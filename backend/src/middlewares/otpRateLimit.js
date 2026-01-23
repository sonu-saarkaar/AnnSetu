import { logger } from '../utils/logger.js';

// In-memory storage for OTP attempts
// In production, use Redis for distributed systems
const otpAttempts = new Map();
const MAX_ATTEMPTS = 3;
const WINDOW_MS = 30 * 60 * 1000; // 30 minutes
const LOCKOUT_MS = 15 * 60 * 1000; // 15 minute lockout

const getAttemptKey = (phone) => `otp_${phone}`;
const getBlockKey = (phone) => `block_${phone}`;

export const otpRateLimit = (req, res, next) => {
  const { phone } = req.body;
  
  if (!phone) {
    return res.status(400).json({ success: false, message: 'Phone number required' });
  }
  
  const blockKey = getBlockKey(phone);
  const blockData = otpAttempts.get(blockKey);
  
  // Check if user is blocked
  if (blockData && Date.now() < blockData.until) {
    const minutesLeft = Math.ceil((blockData.until - Date.now()) / 60000);
    return res.status(429).json({
      success: false,
      message: `Too many attempts. Try again in ${minutesLeft} minutes.`,
    });
  }
  
  const attemptKey = getAttemptKey(phone);
  const attemptData = otpAttempts.get(attemptKey);
  const now = Date.now();
  
  // Reset attempts if window expired
  if (attemptData && now >= attemptData.resetTime) {
    otpAttempts.delete(attemptKey);
    otpAttempts.delete(blockKey);
  }
  
  const currentAttempts = otpAttempts.get(attemptKey);
  
  // Initialize or increment attempts
  if (!currentAttempts) {
    otpAttempts.set(attemptKey, {
      count: 1,
      resetTime: now + WINDOW_MS,
    });
  } else if (currentAttempts.count < MAX_ATTEMPTS) {
    currentAttempts.count++;
  } else {
    // Block user after max attempts
    otpAttempts.set(blockKey, {
      until: now + LOCKOUT_MS,
      phone,
    });
    logger.warn({ phone }, 'OTP rate limit exceeded');
    return res.status(429).json({
      success: false,
      message: `Too many attempts. Account locked for 15 minutes.`,
    });
  }
  
  next();
};

// Cleanup old entries every hour
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of otpAttempts.entries()) {
    if (value.resetTime && now >= value.resetTime) {
      otpAttempts.delete(key);
    } else if (value.until && now >= value.until) {
      otpAttempts.delete(key);
    }
  }
  logger.debug('OTP rate limit cache cleaned');
}, 60 * 60 * 1000);
