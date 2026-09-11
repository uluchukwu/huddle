import { Router } from 'express';
import { protect } from '../middleware/auth.middleware';
import { sendDirectMessage, getDirectMessages, listConversations } from '../controllers/dm.controller';

const router = Router();

router.get('/', protect, listConversations);
router.post('/:userId', protect, sendDirectMessage);
router.get('/:userId', protect, getDirectMessages);

export default router;
