import { Response } from 'express';
import { Types } from 'mongoose';
import { AuthRequest } from '../middleware/auth.middleware';
import Channel from '../models/Channel';

export const createChannel = async (req: AuthRequest, res: Response) => {
  try {
    const { name } = req.body;
    const userId = req.userId as string;

    const existingChannel = await Channel.findOne({ name });
    if (existingChannel) {
      return res.status(400).json({ message: 'Channel name already in use' });
    }

    const channel = await Channel.create({
      name,
      createdBy: userId,
      members: [userId],
    });

    res.status(201).json({
      id: channel._id,
      name: channel.name,
      createdBy: channel.createdBy,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const listChannels = async (_req: AuthRequest, res: Response) => {
  try {
    const channels = await Channel.find();

    res.status(200).json(
      channels.map((channel) => ({
        id: channel._id,
        name: channel.name,
      }))
    );
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const joinChannel = async (req: AuthRequest, res: Response) => {
  try {
    const { channelId } = req.params;
    const userId = req.userId as string;

    const channel = await Channel.findById(channelId);
    if (!channel) {
      return res.status(404).json({ message: 'Channel not found' });
    }

    const alreadyMember = channel.members.some((memberId) => memberId.toString() === userId);
    if (!alreadyMember) {
      channel.members.push(new Types.ObjectId(userId));
      await channel.save();
    }

    res.status(200).json({ channelId: channel._id, joined: true });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
