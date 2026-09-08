import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IMessage extends Document {
  channelId: Types.ObjectId;
  senderId: Types.ObjectId;
  text: string;
  createdAt: Date;
}

const messageSchema = new Schema<IMessage>({
  channelId: { type: Schema.Types.ObjectId, ref: 'Channel', required: true },
  senderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  text: { type: String, required: true, trim: true },
}, { timestamps: { createdAt: true, updatedAt: false } });

messageSchema.index({ channelId: 1, createdAt: 1 });

export default mongoose.model<IMessage>('Message', messageSchema);
