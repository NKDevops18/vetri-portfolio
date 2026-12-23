import { AppError, asyncHandler } from '../middleware/errorHandler.js';
import { MediaAsset } from '../models/MediaAsset.js';
import { Profile } from '../models/Profile.js';
import { optimizeAndStoreProfileImage } from '../utils/imageService.js';

export const uploadProfileImage = asyncHandler(async (req, res) => {
  if (!req.file || !req.file.buffer) {
    throw new AppError('Please attach an image file (JPG, PNG, or WebP).', 400);
  }

  const stored = await optimizeAndStoreProfileImage(req.file.buffer);
  const profile = await Profile.findOneAndUpdate(
    { singletonKey: 'primary' },
    {
      $set: {
        profileImageUrl: stored.url,
        profileImagePublicId: stored.publicId,
      },
    },
    { new: true }
  );

  return res.status(200).json({
    message: 'Profile photograph updated and optimized.',
    image: stored,
    profile,
  });
});

export const serveStoredProfilePhoto = asyncHandler(async (_req, res) => {
  const asset = await MediaAsset.findOne({ key: 'profile-photo' });
  if (!asset) {
    throw new AppError('No uploaded profile photograph found.', 404);
  }

  res.setHeader('Content-Type', asset.mimeType);
  res.setHeader('Content-Disposition', 'inline; filename="profile.webp"');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  return res.status(200).send(asset.data);
});
