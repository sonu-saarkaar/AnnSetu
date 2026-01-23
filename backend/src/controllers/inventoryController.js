import { z } from 'zod';
import { Inventory } from '../models/Inventory.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getInventory = asyncHandler(async (_req, res) => {
  const items = await Inventory.find().sort({ createdAt: -1 });
  res.json({ success: true, items });
});

const updateSchema = z.object({ params: z.object({ id: z.string() }), body: z.object({ status: z.enum(['pending', 'accepted', 'rejected', 'dispatched']) }) });

export const updateInventoryStatus = asyncHandler(async (req, res) => {
  const { id } = updateSchema.parse(req).params;
  const { status } = req.body;
  const item = await Inventory.findByIdAndUpdate(id, { status }, { new: true });
  if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
  res.json({ success: true, item });
});
