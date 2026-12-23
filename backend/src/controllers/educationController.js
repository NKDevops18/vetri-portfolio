import { AppError, asyncHandler } from '../middleware/errorHandler.js';
import { Education } from '../models/Education.js';

export const listEducation = asyncHandler(async (_req, res) => {
  const education = await Education.find().sort({ order: 1, createdAt: 1 }).lean();
  return res.status(200).json({ education });
});

export const createEducation = asyncHandler(async (req, res) => {
  const entry = await Education.create(req.body);
  return res.status(201).json({
    message: 'Education entry added successfully.',
    education: entry,
  });
});

export const updateEducation = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const entry = await Education.findByIdAndUpdate(
    id,
    { $set: req.body },
    { new: true, runValidators: true }
  );
  if (!entry) {
    throw new AppError('Education entry not found.', 404);
  }
  return res.status(200).json({
    message: 'Education updated successfully.',
    education: entry,
  });
});

export const deleteEducation = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deleted = await Education.findByIdAndDelete(id);
  if (!deleted) {
    throw new AppError('Education entry not found.', 404);
  }
  return res.status(200).json({
    message: 'Education entry deleted successfully.',
    id,
  });
});
