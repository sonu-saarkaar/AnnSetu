import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const roles = ['admin', 'donor', 'receiver', 'volunteer', 'warehouse'];
const statuses = ['pending', 'active', 'suspended'];

const userSchema = new mongoose.Schema(
  {
    phone: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    role: { type: String, enum: roles, default: 'receiver' },
    status: { type: String, enum: statuses, default: 'pending' },
    otpHash: { type: String },
    otpExpiresAt: { type: Date },
    refreshTokens: [{ type: String }],
  },
  { timestamps: true }
);

// Indexes for better query performance
userSchema.index({ phone: 1 });
userSchema.index({ role: 1, status: 1 });
userSchema.index({ createdAt: -1 });

userSchema.methods.setOTP = async function (otp) {
  this.otpHash = await bcrypt.hash(otp, 10);
  this.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);
};

userSchema.methods.verifyOTP = async function (otp) {
  if (!this.otpHash || !this.otpExpiresAt) return false;
  if (new Date() > this.otpExpiresAt) return false;
  return bcrypt.compare(otp, this.otpHash);
};

export const User = mongoose.model('User', userSchema);
