import mongoose from 'mongoose';

const mediaAssetSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, trim: true },
    mimeType: { type: String, required: true, enum: ['image/webp', 'image/jpeg', 'image/png'] },
    data: { type: Buffer, required: true },
    byteSize: { type: Number, required: true },
    width: { type: Number, required: true },
    height: { type: Number, required: true },
  },
  {
    timestamps: true,
    collection: 'MediaAssets',
  }
);

export const MediaAsset = mongoose.model('MediaAsset', mediaAssetSchema);
