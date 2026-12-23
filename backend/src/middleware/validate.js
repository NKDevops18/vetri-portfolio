import { z } from 'zod';
import { AppError } from './errorHandler.js';

export function validateBody(schema) {
  return (req, _res, next) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      const field = firstIssue?.path?.join('.') || 'input';
      const msg = firstIssue?.message || 'Invalid input.';
      return next(new AppError(`${field}: ${msg}`, 422));
    }
    req.body = parsed.data;
    return next();
  };
}

export const loginSchema = z.object({
  email: z.string().trim().email('Valid email address is required.').max(160),
  password: z.string().min(6, 'Password must be at least 6 characters.').max(128),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.').max(100),
  email: z.string().trim().email('Please provide a valid email address.').max(160),
  subject: z.string().trim().min(2, 'Subject must be at least 2 characters.').max(150),
  message: z.string().trim().min(5, 'Message must be at least 5 characters.').max(3000),
  website: z.string().max(200).optional().default(''),
});

export const profileUpdateSchema = z.object({
  name: z.string().trim().min(2).max(100),
  displayName: z.string().trim().min(2).max(100),
  monogram: z.string().trim().min(1).max(4),
  degree: z.string().trim().min(2).max(120),
  graduationYear: z.string().trim().min(2).max(10),
  college: z.string().trim().min(2).max(180),
  tagline: z.string().trim().min(2).max(200),
  locationLabel: z.string().trim().max(180).optional().default(''),
  phoneDisplay: z.string().trim().min(5).max(30),
  email: z.string().trim().email().max(160),
  linkedinUrl: z.string().trim().url().max(300),
  githubUrl: z.string().trim().url().max(300),
  personalStatement: z.string().trim().min(10).max(2000),
  careerObjective: z.string().trim().min(10).max(2000),
  targetAreas: z.array(z.string().trim().min(2).max(80)).max(12),
  languages: z.array(z.string().trim().min(2).max(40)).max(12),
  additionalSkills: z
    .array(
      z.object({
        title: z.string().trim().min(2).max(80),
        summary: z.string().trim().min(4).max(240),
      })
    )
    .max(12),
});

export const skillSchema = z.object({
  slug: z.string().trim().min(2).max(80).optional(),
  index: z.string().trim().min(1).max(10),
  name: z.string().trim().min(2).max(120),
  category: z.enum([
    'Sensors & Testing',
    'Assembly & Process',
    'Embedded & Electronics',
    'Relevant Knowledge',
  ]),
  kind: z.enum(['technical', 'knowledge']).default('technical'),
  description: z.string().trim().min(4).max(500),
  order: z.number().int().min(0).max(999).default(0),
});

export const educationSchema = z.object({
  degree: z.string().trim().min(2).max(140),
  institution: z.string().trim().min(2).max(200),
  graduationYear: z.string().trim().min(2).max(20),
  highlights: z.array(z.string().trim().min(1).max(240)).max(10).default([]),
  order: z.number().int().min(0).max(999).default(0),
});

export const experienceSchema = z.object({
  company: z.string().trim().min(2).max(160),
  role: z.string().trim().min(2).max(160),
  year: z.string().trim().min(2).max(40),
  highlights: z.array(z.string().trim().min(2).max(400)).max(12).default([]),
  processStages: z
    .array(
      z.object({
        step: z.string().trim().min(1).max(10),
        id: z.string().trim().min(2).max(60),
        title: z.string().trim().min(2).max(140),
        phase: z.enum(['Assembly', 'Conditioning', 'Testing & QC']),
        summary: z.string().trim().min(4).max(400),
        details: z.array(z.string().trim().min(2).max(300)).max(8).default([]),
      })
    )
    .max(10)
    .default([]),
  order: z.number().int().min(0).max(999).default(0),
});
