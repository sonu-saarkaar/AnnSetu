import { z } from 'zod';
import { Issue } from '../models/Issue.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const createSchema = z.object({
  body: z.object({
    category: z.string().min(2),
    description: z.string().min(5),
    imageUrl: z.string().optional(),
  }),
});

export const createIssue = asyncHandler(async (req, res) => {
  const { category, description, imageUrl } = createSchema.parse(req).body;
  const issue = await Issue.create({
    user: req.user.id,
    category,
    description,
    imageUrl,
  });
  res.status(201).json({ success: true, issue });
});

export const listIssues = asyncHandler(async (_req, res) => {
  const issues = await Issue.find().sort({ createdAt: -1 });
  res.json({ success: true, issues });
});
