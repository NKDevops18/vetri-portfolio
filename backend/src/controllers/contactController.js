import crypto from 'crypto';
import { env } from '../config/env.js';
import { AppError, asyncHandler } from '../middleware/errorHandler.js';
import { ContactMessage } from '../models/ContactMessage.js';

const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;

function hashValue(input) {
  return crypto
    .createHmac('sha256', env.jwtSecret || 'vetrivel-contact-salt')
    .update(input)
    .digest('hex');
}

export const submitContactMessage = asyncHandler(async (req, res) => {
  const { name, email, subject, message, website } = req.body;

  // Honeypot field traps automated spam bots cleanly
  if (website && website.trim().length > 0) {
    throw new AppError('Spam submission rejected.', 400);
  }

  const normalizedEmail = email.toLowerCase();
  const contentHash = hashValue(
    `${normalizedEmail}|${subject.toLowerCase()}|${message.toLowerCase()}`
  );
  const clientIp = req.ip || req.socket?.remoteAddress || 'unknown';
  const ipHash = hashValue(clientIp);

  const recentDuplicate = await ContactMessage.findOne({
    email: normalizedEmail,
    contentHash,
    createdAt: { $gte: new Date(Date.now() - DUPLICATE_WINDOW_MS) },
  });

  if (recentDuplicate) {
    throw new AppError(
      'Duplicate submission detected. We already received this message.',
      409
    );
  }

  const saved = await ContactMessage.create({
    name,
    email: normalizedEmail,
    subject,
    message,
    ipHash,
    contentHash,
  });

  return res.status(201).json({
    status: 'received',
    id: saved._id,
    message: 'Thank you! Your message has been received.',
  });
});

export const listAdminMessages = asyncHandler(async (_req, res) => {
  const messages = await ContactMessage.find()
    .select('-ipHash -contentHash')
    .sort({ createdAt: -1 })
    .lean();

  return res.status(200).json({ messages });
});

export const markMessageRead = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updated = await ContactMessage.findByIdAndUpdate(
    id,
    { $set: { isRead: true } },
    { new: true }
  ).select('-ipHash -contentHash');

  if (!updated) {
    throw new AppError('Message not found.', 404);
  }
  return res.status(200).json({ message: updated });
});

export const deleteAdminMessage = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deleted = await ContactMessage.findByIdAndDelete(id);
  if (!deleted) {
    throw new AppError('Message not found.', 404);
  }
  return res.status(200).json({
    message: 'Contact message deleted successfully.',
    id,
  });
});
