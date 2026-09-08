import { Router } from 'express';
import { protect } from '../middleware/auth.middleware';
import { createChannel, listChannels, joinChannel } from '../controllers/channel.controller';

const router = Router();

router.post('/', protect, createChannel);
router.get('/', protect, listChannels);
router.post('/:channelId/join', protect, joinChannel);

export default router;
