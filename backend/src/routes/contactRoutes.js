import { Router } from 'express';
import { submitContactMessage } from '../controllers/contactController.js';
import { contactLimiter } from '../middleware/rateLimiters.js';
import { contactSchema, validateBody } from '../middleware/validate.js';

const router = Router();

router.post('/', contactLimiter, validateBody(contactSchema), submitContactMessage);

export default router;
