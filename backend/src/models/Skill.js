import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, trim: true, maxlength: 80 },
    index: { type: String, required: true, trim: true, maxlength: 10 },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    category: {
      type: String,
      required: true,
      enum: ['Sensors & Testing', 'Assembly & Process', 'Embedded & Electronics', 'Relevant Knowledge'],
    },
    kind: {
      type: String,
      required: true,
      enum: ['technical', 'knowledge'],
      default: 'technical',
    },
    description: { type: String, required: true, trim: true, maxlength: 500 },
    order: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    collection: 'Skills',
  }
);

skillSchema.index({ kind: 1, order: 1 });

export const Skill = mongoose.model('Skill', skillSchema);
