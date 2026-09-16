import dotenv from 'dotenv';
import type { SignOptions } from 'jsonwebtoken';

dotenv.config();

const requiredVariableNames = [
  'MONGO_URI',
  'JWT_SECRET',
  'JWT_EXPIRES_IN',
  'ALLOWED_ORIGINS',
] as const;

const missingVariableNames = requiredVariableNames.filter(
  (variableName) => !process.env[variableName]?.trim(),
);

if (missingVariableNames.length > 0) {
  throw new Error(
    `Missing required environment variables: ${missingVariableNames.join(', ')}`,
  );
}

const getRequiredVariable = (variableName: (typeof requiredVariableNames)[number]) =>
  process.env[variableName] as string;

const allowedOrigins = getRequiredVariable('ALLOWED_ORIGINS')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

if (allowedOrigins.length === 0) {
  throw new Error('ALLOWED_ORIGINS must contain at least one origin');
}

export const env = {
  port: process.env.PORT || '5000',
  mongoUri: getRequiredVariable('MONGO_URI'),
  jwtSecret: getRequiredVariable('JWT_SECRET'),
  jwtExpiresIn: getRequiredVariable(
    'JWT_EXPIRES_IN',
  ) as NonNullable<SignOptions['expiresIn']>,
  allowedOrigins,
  // Optional: password-reset emails. If unset, the reset link is logged to
  // the server console instead of emailed (so local dev works with no setup).
  emailUser: process.env.EMAIL_USER,
  emailPass: process.env.EMAIL_PASS,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
};
