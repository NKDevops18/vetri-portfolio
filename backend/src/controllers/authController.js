import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';
import { getAuthCookieOptions, signAdminToken } from '../middleware/auth.js';
import { AppError, asyncHandler } from '../middleware/errorHandler.js';
import { Admin } from '../models/Admin.js';

export const login = asyncHandler(async (req, res) => {
  const email = req.body.email.toLowerCase();
  const { password } = req.body;

  const admin = await Admin.findOne({ email });
  if (!admin) {
    throw new AppError('Invalid email or password.', 401);
  }

  const matches = await bcrypt.compare(password, admin.passwordHash);
  if (!matches) {
    throw new AppError('Invalid email or password.', 401);
  }

  admin.lastLoginAt = new Date();
  await admin.save();

  const token = signAdminToken(admin);
  res.cookie(env.cookieName, token, getAuthCookieOptions());

  return res.status(200).json({
    admin: {
      id: admin._id,
      email: admin.email,
      name: admin.name,
      role: admin.role,
      lastLoginAt: admin.lastLoginAt,
    },
  });
});

export const logout = asyncHandler(async (_req, res) => {
  const opts = getAuthCookieOptions();
  res.clearCookie(env.cookieName, {
    httpOnly: opts.httpOnly,
    secure: opts.secure,
    sameSite: opts.sameSite,
    path: opts.path,
  });
  return res.status(200).json({ message: 'Signed out successfully.' });
});

export const getCurrentAdmin = asyncHandler(async (req, res) => {
  return res.status(200).json({
    admin: {
      id: req.admin._id,
      email: req.admin.email,
      name: req.admin.name,
      role: req.admin.role,
      lastLoginAt: req.admin.lastLoginAt,
    },
  });
});
