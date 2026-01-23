import mongoose from 'mongoose';

const inventoryStatuses = ['pending', 'accepted', 'rejected', 'dispatched'];

const inventorySchema = new mongoose.Schema(
  {
    donation: { type: mongoose.Schema.Types.ObjectId, ref: 'Donation' },
    warehouse: { type: mongoose.Schema.Types.ObjectId, ref: 'Warehouse' },
    foodType: { type: String, required: true },
    quantity: { type: String, required: true },
    receivedAt: { type: Date, default: Date.now },
    expiryTime: { type: String, required: true },
    status: { type: String, enum: inventoryStatuses, default: 'pending' },
    source: { type: String, default: 'Donation' },
  },
  { timestamps: true }
);

export const Inventory = mongoose.model('Inventory', inventorySchema);
