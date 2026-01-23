import mongoose from 'mongoose';

const assignmentStatuses = ['assigned', 'picked_up', 'delivered', 'cancelled'];

const assignmentSchema = new mongoose.Schema(
  {
    donation: { type: mongoose.Schema.Types.ObjectId, ref: 'Donation', required: true },
    volunteer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: assignmentStatuses, default: 'assigned' },
    pickupOTP: { type: String, required: true },
    dropOTP: { type: String, required: true },
    notes: { type: String },
  },
  { timestamps: true }
);

// Indexes for better query performance
assignmentSchema.index({ volunteer: 1, status: 1 });
assignmentSchema.index({ donation: 1 });
assignmentSchema.index({ createdAt: -1 });

export const Assignment = mongoose.model('Assignment', assignmentSchema);
