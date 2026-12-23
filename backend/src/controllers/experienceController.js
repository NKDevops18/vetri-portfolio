import { AppError, asyncHandler } from '../middleware/errorHandler.js';
import { Experience } from '../models/Experience.js';

export const listExperience = asyncHandler(async (_req, res) => {
  const experiences = await Experience.find().sort({ order: 1, createdAt: 1 }).lean();
  return res.status(200).json({ experiences });
});

export const createExperience = asyncHandler(async (req, res) => {
  const entry = await Experience.create(req.body);
  return res.status(201).json({
    message: 'Experience entry added successfully.',
    experience: entry,
  });
});

export const updateExperience = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const entry = await Experience.findByIdAndUpdate(
    id,
    { $set: req.body },
    { new: true, runValidators: true }
  );
  if (!entry) {
    throw new AppError('Experience entry not found.', 404);
  }
  return res.status(200).json({
    message: 'Experience updated successfully.',
    experience: entry,
  });
});

export const deleteExperience = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deleted = await Experience.findByIdAndDelete(id);
  if (!deleted) {
    throw new AppError('Experience entry not found.', 404);
  }
  return res.status(200).json({
    message: 'Experience entry deleted successfully.',
    id,
  });
});
