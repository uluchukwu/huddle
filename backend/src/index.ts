import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './config/db';
import { protect, AuthRequest } from './middleware/auth.middleware';
import authRoutes from './routes/auth.routes';
import channelRoutes from './routes/channel.routes';

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/channels', channelRoutes);

app.get('/api/auth/me', protect, (req: AuthRequest, res) => {
  res.json({ userId: req.userId });
});

app.get('/', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));