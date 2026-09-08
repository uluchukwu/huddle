import { Router } from 'express';
import { protect } from '../middleware/auth.middleware';
import { createChannel, listChannels, joinChannel, postMessage, getMessages } from '../controllers/channel.controller';

const router = Router();

router.post('/', protect, createChannel);
router.get('/', protect, listChannels);
router.post('/:channelId/join', protect, joinChannel);
router.post('/:channelId/messages', protect, postMessage);
router.get('/:channelId/messages', protect, getMessages);

export default router;
