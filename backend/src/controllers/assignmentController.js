import { z } from 'zod';
import { Assignment } from '../models/Assignment.js';
import { Donation } from '../models/Donation.js';
import { AuditLog } from '../models/AuditLog.js';
import { generateOTP } from '../services/otpService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { emitRealtime } from '../utils/realtime.js';

const assignSchema = z.object({ body: z.object({ donationId: z.string(), volunteerId: z.string() }) });

export const createAssignment = asyncHandler(async (req, res) => {
  const { donationId, volunteerId } = assignSchema.parse(req).body;
  const donation = await Donation.findById(donationId);
  if (!donation) return res.status(404).json({ success: false, message: 'Donation not found' });

  const pickupOTP = donation.pickupOTP || generateOTP();
  const dropOTP = donation.dropOTP || generateOTP();
  const assignment = await Assignment.create({
    donation: donationId,
    volunteer: volunteerId,
    pickupOTP,
    dropOTP,
    status: 'assigned',
  });

  donation.volunteer = volunteerId;
  donation.pickupOTP = pickupOTP;
  donation.dropOTP = dropOTP;
  donation.status = 'assigned';
  await donation.save();

  await AuditLog.create({
    actor: req.user.id,
    action: 'create_assignment',
    entityType: 'Assignment',
    entityId: assignment._id.toString(),
    metadata: { donationId, volunteerId },
  });

  emitRealtime('assignment:created', { assignmentId: assignment._id, volunteerId });

  res.status(201).json({ success: true, assignment });
});

export const getTasksForVolunteer = asyncHandler(async (req, res) => {
  const { volunteerId } = req.query;
  const assignments = await Assignment.find({ volunteer: volunteerId })
    .populate('donation')
    .sort({ createdAt: -1 });

  const tasks = assignments.map((a) => ({
    id: a._id,
    donationId: a.donation?._id,
    pickupLocation: a.donation?.pickupLocation,
    dropLocation: a.donation?.pickupLocation || 'Receiver location TBD',
    pickupOTP: a.pickupOTP,
    dropOTP: a.dropOTP,
    status: a.status,
    foodDetails: `${a.donation?.foodType || ''} - ${a.donation?.quantity || ''}`,
  }));

  res.json({ success: true, tasks });
});

const otpSchema = z.object({ body: z.object({ assignmentId: z.string(), otp: z.string().length(4) }) });

export const verifyPickupOTP = asyncHandler(async (req, res) => {
  const { assignmentId, otp } = otpSchema.parse(req).body;
  const assignment = await Assignment.findById(assignmentId).populate('donation');
  if (!assignment) return res.status(404).json({ success: false, message: 'Task not found' });
  if (assignment.pickupOTP !== otp) return res.status(400).json({ success: false, message: 'Invalid OTP' });

  assignment.status = 'picked_up';
  assignment.donation.status = 'picked_up';
  await assignment.save();
  await assignment.donation.save();
  await AuditLog.create({
    actor: req.user.id,
    action: 'pickup_verified',
    entityType: 'Assignment',
    entityId: assignmentId,
  });

  emitRealtime('assignment:pickup', { assignmentId, volunteerId: req.user.id });

  res.json({ success: true });
});

export const verifyDropOTP = asyncHandler(async (req, res) => {
  const { assignmentId, otp } = otpSchema.parse(req).body;
  const assignment = await Assignment.findById(assignmentId).populate('donation');
  if (!assignment) return res.status(404).json({ success: false, message: 'Task not found' });
  if (assignment.dropOTP !== otp) return res.status(400).json({ success: false, message: 'Invalid OTP' });

  assignment.status = 'delivered';
  assignment.donation.status = 'delivered';
  await assignment.save();
  await assignment.donation.save();
  await AuditLog.create({
    actor: req.user.id,
    action: 'drop_verified',
    entityType: 'Assignment',
    entityId: assignmentId,
  });

  emitRealtime('assignment:delivered', { assignmentId, volunteerId: req.user.id });

  res.json({ success: true });
});
