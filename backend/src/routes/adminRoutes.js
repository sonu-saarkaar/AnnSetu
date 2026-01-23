import { Router } from 'express';
import { authMiddleware, requireRoles } from '../middlewares/auth.js';
import { getAdminStats, getAuditLogs } from '../controllers/adminController.js';

const router = Router();

router.get('/stats', authMiddleware, requireRoles('admin'), getAdminStats);
router.get('/audit-logs', authMiddleware, requireRoles('admin'), getAuditLogs);

export default router;
