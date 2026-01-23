import { Donation } from '../models/Donation.js';
import { Issue } from '../models/Issue.js';
import { User } from '../models/User.js';
import { AuditLog } from '../models/AuditLog.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getAdminStats = asyncHandler(async (_req, res) => {
  const [donationCount, activeUsers, issuesOpen] = await Promise.all([
    Donation.countDocuments(),
    User.countDocuments({ status: 'active' }),
    Issue.countDocuments({ status: 'open' }),
  ]);

  res.json({
    success: true,
    totalFoodSaved: `${donationCount} batches`,
    activeUsers,
    ongoingDeliveries: donationCount,
    totalDonations: donationCount,
    issuesOpen,
  });
});

export const getAuditLogs = asyncHandler(async (_req, res) => {
  const logs = await AuditLog.find().sort({ createdAt: -1 }).limit(100);
  res.json({ success: true, logs });
});
