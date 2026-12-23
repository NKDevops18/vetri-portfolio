import { Router } from 'express';
import {
  deleteAdminMessage,
  listAdminMessages,
  markMessageRead,
} from '../controllers/contactController.js';
import {
  createEducation,
  deleteEducation,
  listEducation,
  updateEducation,
} from '../controllers/educationController.js';
import {
  createExperience,
  deleteExperience,
  listExperience,
  updateExperience,
} from '../controllers/experienceController.js';
import { uploadProfileImage } from '../controllers/mediaController.js';
import { getAdminProfile, updateAdminProfile } from '../controllers/portfolioController.js';
import {
  createSkill,
  deleteSkill,
  listSkills,
  updateSkill,
} from '../controllers/skillsController.js';
import { requireAuth } from '../middleware/auth.js';
import { uploadProfilePhoto } from '../middleware/upload.js';
import {
  educationSchema,
  experienceSchema,
  profileUpdateSchema,
  skillSchema,
  validateBody,
} from '../middleware/validate.js';

const router = Router();

// Every admin route requires a valid HttpOnly JWT session
router.use(requireAuth);

// Profile & Image Management
router.get('/profile', getAdminProfile);
router.put('/profile', validateBody(profileUpdateSchema), updateAdminProfile);
router.post('/profile/photo', uploadProfilePhoto, uploadProfileImage);

// Skills CRUD
router.get('/skills', listSkills);
router.post('/skills', validateBody(skillSchema), createSkill);
router.put('/skills/:id', validateBody(skillSchema), updateSkill);
router.delete('/skills/:id', deleteSkill);

// Education CRUD
router.get('/education', listEducation);
router.post('/education', validateBody(educationSchema), createEducation);
router.put('/education/:id', validateBody(educationSchema), updateEducation);
router.delete('/education/:id', deleteEducation);

// Experience CRUD
router.get('/experience', listExperience);
router.post('/experience', validateBody(experienceSchema), createExperience);
router.put('/experience/:id', validateBody(experienceSchema), updateExperience);
router.delete('/experience/:id', deleteExperience);

// Contact Submissions Management
router.get('/messages', listAdminMessages);
router.patch('/messages/:id/read', markMessageRead);
router.delete('/messages/:id', deleteAdminMessage);

export default router;
