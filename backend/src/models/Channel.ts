import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IChannel extends Document {
  name: string;
  createdBy: Types.ObjectId;
  members: Types.ObjectId[];
}

const channelSchema = new Schema<IChannel>({
  name: { type: String, required: true, unique: true, trim: true },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  members: [{ type: Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

export default mongoose.model<IChannel>('Channel', channelSchema);
