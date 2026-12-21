import mongoose, { type HydratedDocument, type Model } from 'mongoose';

export interface CampaignFields {
  owner: mongoose.Types.ObjectId;
  name: string;
  description: string;
  system: string;
}

export type CampaignDocument = HydratedDocument<CampaignFields>;

const campaignSchema = new mongoose.Schema<CampaignFields>(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    description: { type: String, trim: true, maxlength: 1000, default: '' },
    system: { type: String, trim: true, default: 'D&D 5e' },
  },
  { timestamps: true },
);

const Campaign = (mongoose.models.Campaign as Model<CampaignFields> | undefined)
  || mongoose.model<CampaignFields>('Campaign', campaignSchema);

export default Campaign;

