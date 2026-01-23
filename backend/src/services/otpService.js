import { logger } from '../utils/logger.js';

export const generateOTP = () => Math.floor(1000 + Math.random() * 9000).toString();

export const sendOTP = async (phone, otp) => {
  // In production integrate with SMS provider. For dev we log the OTP.
  logger.info({ phone, otp }, 'OTP generated');
};
