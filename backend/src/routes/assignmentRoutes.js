import { Router } from 'express';
import { authMiddleware, requireRoles } from '../middlewares/auth.js';
import { createAssignment, getTasksForVolunteer, verifyPickupOTP, verifyDropOTP } from '../controllers/assignmentController.js';

const router = Router();

router.post('/', authMiddleware, requireRoles('admin'), createAssignment);
router.get('/', authMiddleware, requireRoles('volunteer', 'admin'), getTasksForVolunteer);
router.post('/verify-pickup', authMiddleware, requireRoles('volunteer'), verifyPickupOTP);
router.post('/verify-drop', authMiddleware, requireRoles('volunteer'), verifyDropOTP);

export default router;
