import { Router } from 'express';
import { sendOtp, verifyOtp, selectRole, refreshToken, getMe, logout } from '../controllers/authController.js';
import { authMiddleware } from '../middlewares/auth.js';
import { otpRateLimit } from '../middlewares/otpRateLimit.js';

const router = Router();

router.post('/send-otp', otpRateLimit, sendOtp);
router.post('/verify-otp', otpRateLimit, verifyOtp);
router.post('/select-role', selectRole);
router.post('/refresh', refreshToken);
router.get('/me', authMiddleware, getMe);
router.post('/logout', logout);

export default router;
