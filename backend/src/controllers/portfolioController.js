import { AppError, asyncHandler } from '../middleware/errorHandler.js';
import { Education } from '../models/Education.js';
import { Experience } from '../models/Experience.js';
import { Profile } from '../models/Profile.js';
import { Skill } from '../models/Skill.js';
import { DEFAULT_PROFILE } from '../utils/portfolioDefaults.js';

function cleanUrlHandle(url) {
  try {
    const parsed = new URL(url);
    return `${parsed.hostname.replace(/^www\./, '')}${parsed.pathname.replace(/\/+$/, '')}`;
  } catch {
    return url;
  }
}

export const getPublicPortfolio = asyncHandler(async (_req, res) => {
  const [profile, skills, education, experiences] = await Promise.all([
    Profile.findOne({ singletonKey: 'primary' }).lean(),
    Skill.find().sort({ kind: 1, order: 1, createdAt: 1 }).lean(),
    Education.find().sort({ order: 1, createdAt: 1 }).lean(),
    Experience.find().sort({ order: 1, createdAt: 1 }).lean(),
  ]);

  const technicalSkills = skills.filter((s) => s.kind === 'technical');
  const relevantKnowledge = skills.filter((s) => s.kind === 'knowledge');

  return res.status(200).json({
    profile: profile || DEFAULT_PROFILE,
    technicalSkills,
    relevantKnowledge,
    education,
    experiences,
  });
});

export const getAdminProfile = asyncHandler(async (_req, res) => {
  const profile = await Profile.findOne({ singletonKey: 'primary' }).lean();
  if (!profile) {
    throw new AppError('Profile record not found.', 404);
  }
  return res.status(200).json({ profile });
});

export const updateAdminProfile = asyncHandler(async (req, res) => {
  const data = req.body;
  const phoneDigits = data.phoneDisplay.replace(/\s+/g, '');

  const updated = await Profile.findOneAndUpdate(
    { singletonKey: 'primary' },
    {
      $set: {
        name: data.name,
        displayName: data.displayName,
        monogram: data.monogram.toUpperCase(),
        degree: data.degree,
        graduationYear: data.graduationYear,
        college: data.college,
        tagline: data.tagline,
        locationLabel: data.locationLabel || '',
        phoneDisplay: data.phoneDisplay,
        phoneHref: `tel:${phoneDigits}`,
        email: data.email.toLowerCase(),
        emailHref: `mailto:${data.email.toLowerCase()}`,
        linkedinUrl: data.linkedinUrl,
        linkedinHandle: cleanUrlHandle(data.linkedinUrl),
        githubUrl: data.githubUrl,
        githubHandle: cleanUrlHandle(data.githubUrl),
        personalStatement: data.personalStatement,
        careerObjective: data.careerObjective,
        targetAreas: data.targetAreas,
        languages: data.languages,
        additionalSkills: data.additionalSkills,
      },
    },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  );

  return res.status(200).json({
    message: 'Profile updated successfully.',
    profile: updated,
  });
});
