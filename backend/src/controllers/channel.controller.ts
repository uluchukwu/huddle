import { Response } from 'express';
import { Types } from 'mongoose';
import { AuthRequest } from '../middleware/auth.middleware';
import Channel from '../models/Channel';
import Message from '../models/Message';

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
    const channelId = req.params.channelId as string;
    const userId = req.userId as string;

    if (!Types.ObjectId.isValid(channelId)) {
      return res.status(400).json({ message: 'Invalid channel id' });
    }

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

export const postMessage = async (req: AuthRequest, res: Response) => {
  try {
    const channelId = req.params.channelId as string;
    const { text } = req.body;
    const userId = req.userId as string;

    if (!Types.ObjectId.isValid(channelId)) {
      return res.status(400).json({ message: 'Invalid channel id' });
    }

    const channel = await Channel.findById(channelId);
    if (!channel) {
      return res.status(404).json({ message: 'Channel not found' });
    }

    const isMember = channel.members.some((memberId) => memberId.toString() === userId);
    if (!isMember) {
      return res.status(403).json({ message: 'Join the channel before posting' });
    }

    const message = await Message.create({
      channelId,
      senderId: userId,
      text,
    });

    await message.populate('senderId', 'name');

    res.status(201).json({
      id: message._id,
      channelId: message.channelId,
      senderId: (message.senderId as any)._id,
      senderName: (message.senderId as any).name,
      text: message.text,
      createdAt: message.createdAt,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getMessages = async (req: AuthRequest, res: Response) => {
  try {
    const channelId = req.params.channelId as string;
    const userId = req.userId as string;
    const sinceParam = req.query.since as string | undefined;

    if (!Types.ObjectId.isValid(channelId)) {
      return res.status(400).json({ message: 'Invalid channel id' });
    }

    const channel = await Channel.findById(channelId);
    if (!channel) {
      return res.status(404).json({ message: 'Channel not found' });
    }

    const isMember = channel.members.some((memberId) => memberId.toString() === userId);
    if (!isMember) {
      return res.status(403).json({ message: 'Join the channel before viewing messages' });
    }

    let sinceDate = new Date(0);
    if (sinceParam) {
      sinceDate = /^\d+$/.test(sinceParam) ? new Date(Number(sinceParam)) : new Date(sinceParam);
    }

    const messages = await Message.find({
      channelId,
      createdAt: { $gt: sinceDate },
    })
      .sort({ createdAt: 1 })
      .populate('senderId', 'name');

    res.status(200).json(
      messages.map((message) => ({
        id: message._id,
        senderId: (message.senderId as any)._id,
        senderName: (message.senderId as any).name,
        text: message.text,
        createdAt: message.createdAt,
      }))
    );
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
