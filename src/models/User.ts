import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  fullName?: string;
  description?: string;
  experience?: string;
  age?: number;
  role: string;
  plan: string;
  planMode?: 'demo';
  planSeized: boolean;
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // optional for admins via env
  fullName: { type: String },
  description: { type: String },
  experience: { type: String },
  age: { type: Number },
  role: { type: String, default: 'USER' },
  plan: { type: String, default: 'Basic' },
  planMode: { type: String, enum: ['demo'] },
  planSeized: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
