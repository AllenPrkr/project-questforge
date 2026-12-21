import mongoose, { type HydratedDocument, type Model } from 'mongoose';

export interface UserFields {
  name: string;
  email: string;
  password: string;
}

export type UserDocument = HydratedDocument<UserFields>;

const userSchema = new mongoose.Schema<UserFields>(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 30 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
  },
  { timestamps: true },
);

const User = (mongoose.models.User as Model<UserFields> | undefined)
  || mongoose.model<UserFields>('User', userSchema);

export default User;

