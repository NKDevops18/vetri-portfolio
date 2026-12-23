import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';
import { Admin } from '../models/Admin.js';
import { Education } from '../models/Education.js';
import { Experience } from '../models/Experience.js';
import { Profile } from '../models/Profile.js';
import { Skill } from '../models/Skill.js';
import {
  DEFAULT_EDUCATION,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROFILE,
  DEFAULT_SKILLS,
} from './portfolioDefaults.js';

export async function seedPortfolioContent() {
  const profileCount = await Profile.countDocuments();
  if (profileCount === 0) {
    await Profile.create(DEFAULT_PROFILE);
  }

  const skillCount = await Skill.countDocuments();
  if (skillCount === 0) {
    await Skill.insertMany(DEFAULT_SKILLS);
  }

  const eduCount = await Education.countDocuments();
  if (eduCount === 0) {
    await Education.insertMany(DEFAULT_EDUCATION);
  }

  const expCount = await Experience.countDocuments();
  if (expCount === 0) {
    await Experience.insertMany(DEFAULT_EXPERIENCES);
  }
}

export async function seedAdminFromEnv() {
  if (!env.adminEmail || !env.adminPassword) {
    return false;
  }

  const existing = await Admin.findOne({ email: env.adminEmail });
  if (existing) {
    return false;
  }

  const passwordHash = await bcrypt.hash(env.adminPassword, 12);
  await Admin.create({
    email: env.adminEmail,
    name: env.adminName || 'S. Vetrivel',
    passwordHash,
    role: 'admin',
  });
  return true;
}

export async function ensureSeedData() {
  await seedPortfolioContent();
  await seedAdminFromEnv();
}
