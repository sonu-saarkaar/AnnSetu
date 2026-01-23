import { Router } from 'express';
import { authMiddleware, requireRoles } from '../middlewares/auth.js';
import { createDonation, getAvailableFood, getDonations, requestFood } from '../controllers/donationController.js';

const router = Router();

router.post('/', authMiddleware, requireRoles('donor'), createDonation);
router.get('/', authMiddleware, getDonations);
router.get('/available', authMiddleware, getAvailableFood);
router.post('/request', authMiddleware, requireRoles('receiver'), requestFood);

export default router;
