import { z } from 'zod';
import { Donation } from '../models/Donation.js';
import { Inventory } from '../models/Inventory.js';
import { Request } from '../models/Request.js';
import { AuditLog } from '../models/AuditLog.js';
import { generateOTP } from '../services/otpService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { emitRealtime } from '../utils/realtime.js';

const createDonationSchema = z.object({
  body: z.object({
    foodType: z.string().min(2),
    quantity: z.string().min(1),
    expiryTime: z.string().min(2),
    pickupLocation: z.string().min(5),
  }),
});

export const createDonation = asyncHandler(async (req, res) => {
  const { foodType, quantity, expiryTime, pickupLocation } = createDonationSchema.parse(req).body;
  const pickupOTP = generateOTP();
  const donation = await Donation.create({
    donor: req.user.id,
    foodType,
    quantity,
    expiryTime,
    pickupLocation,
    pickupOTP,
    status: 'pending',
  });

  await Inventory.create({
    donation: donation._id,
    foodType,
    quantity,
    expiryTime,
    status: 'pending',
    source: 'Donation',
  });

  await AuditLog.create({
    actor: req.user.id,
    action: 'create_donation',
    entityType: 'Donation',
    entityId: donation._id.toString(),
    metadata: { foodType, quantity },
  });

  emitRealtime('donation:created', { id: donation._id, donor: req.user.id });

  res.status(201).json({ success: true, donation });
});

export const getDonations = asyncHandler(async (req, res) => {
  const { donorId } = req.query;
  const query = donorId ? { donor: donorId } : {};
  const donations = await Donation.find(query).sort({ createdAt: -1 });
  res.json({ success: true, donations });
});

export const getAvailableFood = asyncHandler(async (_req, res) => {
  const donations = await Donation.find({ status: { $in: ['pending', 'assigned'] } }).sort({ createdAt: -1 });
  res.json({ success: true, donations });
});

const requestFoodSchema = z.object({ body: z.object({ donationId: z.string(), receiverId: z.string() }) });

export const requestFood = asyncHandler(async (req, res) => {
  const { donationId, receiverId } = requestFoodSchema.parse(req).body;
  const donation = await Donation.findById(donationId);
  if (!donation) return res.status(404).json({ success: false, message: 'Donation not found' });
  if (donation.status !== 'pending') return res.status(400).json({ success: false, message: 'Donation already assigned' });

  const dropOTP = generateOTP();
  donation.receiver = receiverId;
  donation.dropOTP = dropOTP;
  donation.status = 'assigned';
  await donation.save();

  await Request.create({ donation: donationId, receiver: receiverId, status: 'approved' });
  await AuditLog.create({
    actor: receiverId,
    action: 'request_food',
    entityType: 'Donation',
    entityId: donationId,
    metadata: { dropOTP },
  });

  emitRealtime('donation:assigned', { id: donationId, receiverId });

  res.json({ success: true, dropOTP });
});
