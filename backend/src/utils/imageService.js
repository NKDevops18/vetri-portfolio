import { v2 as cloudinary } from 'cloudinary';
import sharp from 'sharp';
import { env } from '../config/env.js';
import { AppError } from '../middleware/errorHandler.js';
import { detectImageSignature } from '../middleware/upload.js';
import { MediaAsset } from '../models/MediaAsset.js';

function isCloudinaryConfigured() {
  return Boolean(
    env.cloudinary.cloudName && env.cloudinary.apiKey && env.cloudinary.apiSecret
  );
}

function uploadBufferToCloudinary(buffer, publicId) {
  cloudinary.config({
    cloud_name: env.cloudinary.cloudName,
    api_key: env.cloudinary.apiKey,
    api_secret: env.cloudinary.apiSecret,
    secure: true,
  });

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: env.cloudinary.folder,
        public_id: publicId,
        overwrite: true,
        resource_type: 'image',
        format: 'webp',
      },
      (err, result) => {
        if (err || !result) return reject(err || new Error('Cloudinary upload failed.'));
        return resolve(result);
      }
    );
    stream.end(buffer);
  });
}

export async function optimizeAndStoreProfileImage(fileBuffer) {
  const detectedMime = detectImageSignature(fileBuffer);
  if (!detectedMime) {
    throw new AppError('Invalid image file signature. Only real JPG, PNG, or WebP files are accepted.', 400);
  }

  let optimized;
  try {
    optimized = await sharp(fileBuffer)
      .rotate()
      .resize({ width: 900, height: 1125, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 86 })
      .toBuffer({ resolveWithObject: true });
  } catch {
    throw new AppError('Unable to decode uploaded image.', 400);
  }

  if (isCloudinaryConfigured()) {
    const result = await uploadBufferToCloudinary(optimized.data, 'profile-portrait');
    return {
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width || optimized.info.width,
      height: result.height || optimized.info.height,
      byteSize: optimized.data.length,
      storage: 'cloudinary',
    };
  }

  await MediaAsset.findOneAndUpdate(
    { key: 'profile-photo' },
    {
      key: 'profile-photo',
      mimeType: 'image/webp',
      data: optimized.data,
      byteSize: optimized.data.length,
      width: optimized.info.width,
      height: optimized.info.height,
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  return {
    url: `/api/portfolio/photo?v=${Date.now()}`,
    publicId: 'media:profile-photo',
    width: optimized.info.width,
    height: optimized.info.height,
    byteSize: optimized.data.length,
    storage: 'mongodb',
  };
}
