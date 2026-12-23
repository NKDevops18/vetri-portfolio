import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const DEFAULT_ORIGINS = [
  'http://127.0.0.1:4173',
  'http://localhost:4173',
  'http://127.0.0.1:5173',
  'http://localhost:5173',
];

function parseOrigins(raw) {
  if (!raw || !raw.trim()) return DEFAULT_ORIGINS;
  return raw
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);
}

export const env = {
  port: Number(process.env.PORT || 8000),
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',
  mongodbUri: (process.env.MONGODB_URI || '').trim(),
  useInMemoryDb: process.env.USE_IN_MEMORY_DB === 'true',
  jwtSecret: (process.env.JWT_SECRET || '').trim(),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  cookieName: process.env.COOKIE_NAME || 'vetrivel_admin_token',
  cookieSecure:
    process.env.COOKIE_SECURE !== undefined
      ? process.env.COOKIE_SECURE === 'true'
      : process.env.NODE_ENV === 'production',
  cookieSameSite:
    process.env.COOKIE_SAME_SITE || (process.env.NODE_ENV === 'production' ? 'none' : 'lax'),
  adminEmail: (process.env.ADMIN_EMAIL || '').trim().toLowerCase(),
  adminName: (process.env.ADMIN_NAME || 'S. Vetrivel').trim(),
  adminPassword: process.env.ADMIN_PASSWORD || '',
  corsOrigins: parseOrigins(process.env.CORS_ORIGINS),
  cloudinary: {
    cloudName: (process.env.CLOUDINARY_CLOUD_NAME || '').trim(),
    apiKey: (process.env.CLOUDINARY_API_KEY || '').trim(),
    apiSecret: (process.env.CLOUDINARY_API_SECRET || '').trim(),
    folder: (process.env.CLOUDINARY_FOLDER || 'vetrivel-portfolio').trim(),
  },
};

export function validateRuntimeEnv() {
  if (!env.jwtSecret || env.jwtSecret.length < 16) {
    throw new Error('JWT_SECRET must be configured with at least 16 characters.');
  }
  if (env.isProd && (!env.mongodbUri || env.mongodbUri.includes('<username>'))) {
    throw new Error('MONGODB_URI must be set to a valid MongoDB Atlas connection string in production.');
  }
  if (!env.useInMemoryDb && !env.mongodbUri) {
    throw new Error('MONGODB_URI is required unless USE_IN_MEMORY_DB=true for local development.');
  }
}
