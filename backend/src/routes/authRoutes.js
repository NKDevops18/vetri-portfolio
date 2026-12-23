import { Router } from 'express';
import { getCurrentAdmin, login, logout } from '../controllers/authController.js';
import { requireAuth } from '../middleware/auth.js';
import { loginLimiter } from '../middleware/rateLimiters.js';
import { loginSchema, validateBody } from '../middleware/validate.js';

const router = Router();

// Note: Public registration is intentionally absent. Admin is provisioned via CLI seed.
router.post('/login', loginLimiter, validateBody(loginSchema), login);
router.post('/logout', logout);
router.get('/me', requireAuth, getCurrentAdmin);

export default router;
