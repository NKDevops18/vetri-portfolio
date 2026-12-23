import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema(
  {
    degree: { type: String, required: true, trim: true, maxlength: 140 },
    institution: { type: String, required: true, trim: true, maxlength: 200 },
    graduationYear: { type: String, required: true, trim: true, maxlength: 20 },
    highlights: { type: [String], default: [] },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    collection: 'Education',
  }
);

export const Education = mongoose.model('Education', educationSchema);
