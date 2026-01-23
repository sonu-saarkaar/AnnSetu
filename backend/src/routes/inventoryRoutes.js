import { Router } from 'express';
import { authMiddleware, requireRoles } from '../middlewares/auth.js';
import { getInventory, updateInventoryStatus } from '../controllers/inventoryController.js';

const router = Router();

router.get('/', authMiddleware, requireRoles('warehouse', 'admin'), getInventory);
router.patch('/:id', authMiddleware, requireRoles('warehouse', 'admin'), updateInventoryStatus);

export default router;
