import { Response } from 'express';
import { Types } from 'mongoose';
import { AuthRequest } from '../middleware/auth.middleware';
import User from '../models/User';
import DirectMessage from '../models/DirectMessage';

export const sendDirectMessage = async (req: AuthRequest, res: Response) => {
  try {
    const recipientId = req.params.userId as string;
    const { text } = req.body;
    const senderId = req.userId as string;

    if (!Types.ObjectId.isValid(recipientId)) {
      return res.status(400).json({ message: 'Invalid user id' });
    }

    if (recipientId === senderId) {
      return res.status(400).json({ message: 'Cannot send a message to yourself' });
    }

    const recipient = await User.findById(recipientId);
    if (!recipient) {
      return res.status(404).json({ message: 'User not found' });
    }

    const message = await DirectMessage.create({
      senderId,
      recipientId,
      text,
    });

    res.status(201).json({
      id: message._id,
      senderId: message.senderId,
      recipientId: message.recipientId,
      text: message.text,
      createdAt: message.createdAt,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const getDirectMessages = async (req: AuthRequest, res: Response) => {
  try {
    const otherUserId = req.params.userId as string;
    const currentUserId = req.userId as string;
    const sinceParam = req.query.since as string | undefined;

    if (!Types.ObjectId.isValid(otherUserId)) {
      return res.status(400).json({ message: 'Invalid user id' });
    }

    const otherUser = await User.findById(otherUserId);
    if (!otherUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    let sinceDate = new Date(0);
    if (sinceParam) {
      sinceDate = /^\d+$/.test(sinceParam) ? new Date(Number(sinceParam)) : new Date(sinceParam);
    }

    const messages = await DirectMessage.find({
      $or: [
        { senderId: currentUserId, recipientId: otherUserId },
        { senderId: otherUserId, recipientId: currentUserId },
      ],
      createdAt: { $gt: sinceDate },
    }).sort({ createdAt: 1 });

    res.status(200).json(
      messages.map((message) => ({
        id: message._id,
        senderId: message.senderId,
        recipientId: message.recipientId,
        text: message.text,
        createdAt: message.createdAt,
      }))
    );
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

export const listConversations = async (req: AuthRequest, res: Response) => {
  try {
    const currentUserId = new Types.ObjectId(req.userId as string);

    const conversations = await DirectMessage.aggregate([
      {
        $match: {
          $or: [{ senderId: currentUserId }, { recipientId: currentUserId }],
        },
      },
      {
        $addFields: {
          otherUserId: {
            $cond: [{ $eq: ['$senderId', currentUserId] }, '$recipientId', '$senderId'],
          },
        },
      },
      {
        $sort: { createdAt: -1 },
      },
      {
        $group: {
          _id: '$otherUserId',
          lastMessageAt: { $first: '$createdAt' },
        },
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user',
        },
      },
      { $unwind: '$user' },
      { $sort: { lastMessageAt: -1 } },
    ]);

    res.status(200).json(
      conversations.map((conversation) => ({
        userId: conversation._id,
        name: conversation.user.name,
        lastMessageAt: conversation.lastMessageAt,
      }))
    );
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
