import nodemailer from 'nodemailer';
import { env } from '../config/env';

const transporter = env.emailUser && env.emailPass
  ? nodemailer.createTransport({
      service: 'gmail',
      auth: { user: env.emailUser, pass: env.emailPass },
    })
  : null;

export const sendPasswordResetEmail = async (to: string, resetLink: string) => {
  if (!transporter) {
    console.log(`[mailer] EMAIL_USER/EMAIL_PASS not set — reset link for ${to}: ${resetLink}`);
    return;
  }

  await transporter.sendMail({
    from: env.emailUser,
    to,
    subject: 'Reset your Huddle password',
    text: `You requested a password reset for your Huddle account.\n\nReset your password: ${resetLink}\n\nThis link expires in 1 hour. If you didn't request this, ignore this email.`,
    html: `<p>You requested a password reset for your Huddle account.</p><p><a href="${resetLink}">Reset your password</a></p><p>This link expires in 1 hour. If you didn't request this, ignore this email.</p>`,
  });
};
