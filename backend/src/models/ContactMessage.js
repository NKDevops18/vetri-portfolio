import mongoose from 'mongoose';

const contactMessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    subject: { type: String, required: true, trim: true, minlength: 2, maxlength: 150 },
    message: { type: String, required: true, trim: true, minlength: 5, maxlength: 3000 },
    ipHash: { type: String, required: true, index: true },
    contentHash: { type: String, required: true, index: true },
    isRead: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    collection: 'ContactMessages',
  }
);

contactMessageSchema.index({ createdAt: -1 });
contactMessageSchema.index({ email: 1, contentHash: 1, createdAt: -1 });

export const ContactMessage = mongoose.model('ContactMessage', contactMessageSchema);
