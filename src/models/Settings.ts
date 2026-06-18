import mongoose, { Schema, Document } from 'mongoose';

export interface ISettings extends Document {
  contactEmail: string;
  phone?: string;
}

const SettingsSchema: Schema = new Schema({
  contactEmail: { type: String, default: 'info@merchtradetsdb.com' },
  phone: { type: String },
});

export default mongoose.models.Settings || mongoose.model<ISettings>('Settings', SettingsSchema);
