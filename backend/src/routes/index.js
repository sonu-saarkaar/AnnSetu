import { Router } from 'express';
import authRoutes from './authRoutes.js';
import donationRoutes from './donationRoutes.js';
import assignmentRoutes from './assignmentRoutes.js';
import inventoryRoutes from './inventoryRoutes.js';
import issueRoutes from './issueRoutes.js';
import adminRoutes from './adminRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/donations', donationRoutes);
router.use('/assignments', assignmentRoutes);
router.use('/inventory', inventoryRoutes);
router.use('/issues', issueRoutes);
router.use('/admin', adminRoutes);

export default router;
