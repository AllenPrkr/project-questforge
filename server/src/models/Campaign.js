import mongoose from 'mongoose';

const campaignSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: '',
    },
    system: {
      type: String,
      trim: true,
      default: 'D&D 5e',
    },
  },
  { timestamps: true },
);

export default mongoose.model('Campaign', campaignSchema);
