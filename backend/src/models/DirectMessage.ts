import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IDirectMessage extends Document {
  senderId: Types.ObjectId;
  recipientId: Types.ObjectId;
  text: string;
  createdAt: Date;
}

const directMessageSchema = new Schema<IDirectMessage>({
  senderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  recipientId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  text: { type: String, required: true, trim: true },
}, { timestamps: { createdAt: true, updatedAt: false } });

directMessageSchema.index({ senderId: 1, recipientId: 1, createdAt: 1 });
directMessageSchema.index({ recipientId: 1, senderId: 1, createdAt: 1 });

export default mongoose.model<IDirectMessage>('DirectMessage', directMessageSchema);
