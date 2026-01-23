import mongoose from 'mongoose';

const issueStatuses = ['open', 'in_progress', 'resolved'];

const issueSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String },
    status: { type: String, enum: issueStatuses, default: 'open' },
  },
  { timestamps: true }
);

export const Issue = mongoose.model('Issue', issueSchema);
