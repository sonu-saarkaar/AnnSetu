import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.js';
import { createIssue, listIssues } from '../controllers/issueController.js';

const router = Router();

router.post('/', authMiddleware, createIssue);
router.get('/', authMiddleware, listIssues);

export default router;
