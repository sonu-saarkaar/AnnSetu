import { z } from 'zod';
import { User } from '../models/User.js';
import { generateOTP, sendOTP } from '../services/otpService.js';
import { generateTokens, verifyRefresh } from '../services/tokenService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { env } from '../config/env.js';

// Phone validation: Must be 10 digits (Indian format)
const phoneSchema = z.object({
  body: z.object({
    phone: z.string().regex(/^[6-9]\d{9}$/, 'Invalid phone number format'),
  }),
});

export const sendOtp = asyncHandler(async (req, res) => {
  const { phone } = phoneSchema.parse(req).body;
  let user = await User.findOne({ phone });
  if (!user) {
    user = await User.create({ phone, name: `User ${phone.slice(-4)}` });
  }

  const otp = generateOTP();
  await user.setOTP(otp);
  await user.save();
  await sendOTP(phone, otp);

  res.json({
    success: true,
    message: 'OTP sent successfully to your phone',
    // NEVER return OTP in response - not even in development
  });
});

const verifySchema = z.object({
  body: z.object({
    phone: z.string().regex(/^[6-9]\d{9}$/, 'Invalid phone number format'),
    otp: z.string().regex(/^\d{4}$/, 'Invalid OTP format'),
  }),
});

export const verifyOtp = asyncHandler(async (req, res) => {
  const { phone, otp } = verifySchema.parse(req).body;
  const user = await User.findOne({ phone });
  if (!user) return res.status(400).json({ success: false, message: 'User not found' });

  const valid = await user.verifyOTP(otp);
  if (!valid) return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });

  user.status = user.status === 'pending' ? 'pending' : 'active';
  const tokens = generateTokens(user._id.toString(), user.role);
  user.refreshTokens.push(tokens.refreshToken);
  await user.save();

  res.json({
    success: true,
    isNewUser: user.status === 'pending',
    user: { id: user._id, phone: user.phone, role: user.role, name: user.name, status: user.status },
    ...tokens,
  });
});

const selectRoleSchema = z.object({
  body: z.object({
    phone: z.string().min(10).max(15),
    role: z.enum(['admin', 'donor', 'receiver', 'volunteer', 'warehouse']),
    name: z.string().min(2).max(80).optional(),
  }),
});

export const selectRole = asyncHandler(async (req, res) => {
  const { phone, role, name } = selectRoleSchema.parse(req).body;
  const user = await User.findOne({ phone });
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });

  user.role = role;
  user.status = 'active';
  if (name) user.name = name;
  const tokens = generateTokens(user._id.toString(), user.role);
  user.refreshTokens.push(tokens.refreshToken);
  await user.save();

  res.json({
    success: true,
    user: { id: user._id, phone: user.phone, role: user.role, name: user.name, status: user.status },
    ...tokens,
  });
});

const refreshSchema = z.object({ body: z.object({ refreshToken: z.string() }) });

export const refreshToken = asyncHandler(async (req, res) => {
  const { refreshToken } = refreshSchema.parse(req).body;
  const payload = verifyRefresh(refreshToken);
  const user = await User.findById(payload.sub);
  if (!user || !user.refreshTokens.includes(refreshToken)) {
    return res.status(401).json({ success: false, message: 'Invalid refresh token' });
  }
  const tokens = generateTokens(user._id.toString(), user.role);
  user.refreshTokens = user.refreshTokens.filter((t) => t !== refreshToken);
  user.refreshTokens.push(tokens.refreshToken);
  await user.save();
  res.json({ success: true, ...tokens });
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json({ success: true, user: { id: user._id, phone: user.phone, role: user.role, name: user.name, status: user.status } });
});

export const logout = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;
  if (refreshToken) {
    try {
      const payload = verifyRefresh(refreshToken);
      await User.updateOne({ _id: payload.sub }, { $pull: { refreshTokens: refreshToken } });
    } catch (_) {
      // ignore invalid refresh
    }
  }
  res.json({ success: true });
});
