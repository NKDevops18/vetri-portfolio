import { AppError, asyncHandler } from '../middleware/errorHandler.js';
import { Skill } from '../models/Skill.js';

function makeSlug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
}

export const listSkills = asyncHandler(async (_req, res) => {
  const skills = await Skill.find().sort({ kind: 1, order: 1, createdAt: 1 }).lean();
  return res.status(200).json({ skills });
});

export const createSkill = asyncHandler(async (req, res) => {
  const slug = req.body.slug || `${makeSlug(req.body.name)}-${Date.now().toString(36)}`;
  const skill = await Skill.create({
    ...req.body,
    slug,
  });
  return res.status(201).json({
    message: 'Skill created successfully.',
    skill,
  });
});

export const updateSkill = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const skill = await Skill.findByIdAndUpdate(
    id,
    {
      $set: {
        ...req.body,
        slug: req.body.slug || makeSlug(req.body.name),
      },
    },
    { new: true, runValidators: true }
  );
  if (!skill) {
    throw new AppError('Skill not found.', 404);
  }
  return res.status(200).json({
    message: 'Skill updated successfully.',
    skill,
  });
});

export const deleteSkill = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const deleted = await Skill.findByIdAndDelete(id);
  if (!deleted) {
    throw new AppError('Skill not found.', 404);
  }
  return res.status(200).json({
    message: 'Skill deleted successfully.',
    id,
  });
});
