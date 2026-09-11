import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import User from '../models/User';

export const listUsers = async (req: AuthRequest, res: Response) => {
  try {
    const currentUserId = req.userId as string;

    const users = await User.find({ _id: { $ne: currentUserId } }).select('name');

    res.status(200).json(
      users.map((user) => ({
        id: user._id,
        name: user.name,
      }))
    );
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};
