import mongoose from 'mongoose';

const donationStatuses = ['pending', 'assigned', 'picked_up', 'delivered', 'cancelled'];

const donationSchema = new mongoose.Schema(
  {
    donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    volunteer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    receiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    warehouse: { type: mongoose.Schema.Types.ObjectId, ref: 'Warehouse' },
    foodType: { type: String, required: true, trim: true },
    quantity: { type: String, required: true, trim: true },
    expiryTime: { type: String, required: true },
    pickupLocation: { type: String, required: true },
    pickupOTP: { type: String, required: true },
    dropOTP: { type: String },
    status: { type: String, enum: donationStatuses, default: 'pending' },
    notes: { type: String },
  },
  { timestamps: true }
);

// Indexes for better query performance
donationSchema.index({ donor: 1, createdAt: -1 });
donationSchema.index({ status: 1, createdAt: -1 });
donationSchema.index({ volunteer: 1 });
donationSchema.index({ receiver: 1 });
donationSchema.index({ warehouse: 1 });

export const Donation = mongoose.model('Donation', donationSchema);

