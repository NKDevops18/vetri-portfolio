import mongoose from 'mongoose';

const processStageSchema = new mongoose.Schema(
  {
    step: { type: String, required: true, trim: true, maxlength: 10 },
    id: { type: String, required: true, trim: true, maxlength: 60 },
    title: { type: String, required: true, trim: true, maxlength: 140 },
    phase: {
      type: String,
      required: true,
      enum: ['Assembly', 'Conditioning', 'Testing & QC'],
    },
    summary: { type: String, required: true, trim: true, maxlength: 400 },
    details: { type: [String], default: [] },
  },
  { _id: false }
);

const experienceSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true, maxlength: 160 },
    role: { type: String, required: true, trim: true, maxlength: 160 },
    year: { type: String, required: true, trim: true, maxlength: 40 },
    highlights: { type: [String], default: [] },
    processStages: { type: [processStageSchema], default: [] },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    collection: 'Experience',
  }
);

export const Experience = mongoose.model('Experience', experienceSchema);
