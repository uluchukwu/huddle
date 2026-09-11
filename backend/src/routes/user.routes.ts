import { Router } from 'express';
import { protect } from '../middleware/auth.middleware';
import { listUsers } from '../controllers/user.controller';

const router = Router();

router.get('/', protect, listUsers);

export default router;
