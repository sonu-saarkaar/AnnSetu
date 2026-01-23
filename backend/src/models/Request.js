import mongoose from 'mongoose';

const requestStatuses = ['pending', 'approved', 'rejected', 'fulfilled'];

const requestSchema = new mongoose.Schema(
  {
    donation: { type: mongoose.Schema.Types.ObjectId, ref: 'Donation', required: true },
    receiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: requestStatuses, default: 'pending' },
    notes: { type: String },
  },
  { timestamps: true }
);

// Indexes for better query performance
requestSchema.index({ receiver: 1, status: 1 });
requestSchema.index({ donation: 1 });
requestSchema.index({ createdAt: -1 });

export const Request = mongoose.model('Request', requestSchema);
