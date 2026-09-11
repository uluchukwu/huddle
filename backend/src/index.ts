import express, { NextFunction, Request, Response } from 'express';
import cors, { CorsOptions } from 'cors';
import mongoose from 'mongoose';
import { connectDB } from './config/db';
import { env } from './config/env';
import { protect, AuthRequest } from './middleware/auth.middleware';
import authRoutes from './routes/auth.routes';
import channelRoutes from './routes/channel.routes';
import dmRoutes from './routes/dm.routes';
import userRoutes from './routes/user.routes';

connectDB();

const app = express();
const corsOptions: CorsOptions = {
  origin(origin, callback) {
    if (!origin || env.allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }

    callback(new Error('Origin not allowed'));
  },
};

app.use(cors(corsOptions));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/channels', channelRoutes);
app.use('/api/dms', dmRoutes);
app.use('/api/users', userRoutes);

app.get('/api/auth/me', protect, (req: AuthRequest, res) => {
  res.json({ userId: req.userId });
});

app.get('/', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/health', (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;
  res.status(dbConnected ? 200 : 503).json({
    status: dbConnected ? 'ok' : 'degraded',
    database: dbConnected ? 'ok' : 'disconnected',
    uptime: process.uptime()
  });
});

app.use((error: Error, _req: Request, res: Response, next: NextFunction) => {
  if (error.message === 'Origin not allowed') {
    res.status(403).json({ message: 'Origin not allowed' });
    return;
  }

  next(error);
});

app.listen(env.port, () => console.log(`Server running on port ${env.port}`));
