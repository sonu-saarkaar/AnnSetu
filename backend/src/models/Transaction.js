import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['donation', 'request', 'inventory', 'assignment'], required: true },
    amount: { type: Number, default: 0 },
    metadata: { type: Object },
    status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'completed' },
    actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export const Transaction = mongoose.model('Transaction', transactionSchema);
