import { Router } from 'express';
import { getPublicPortfolio } from '../controllers/portfolioController.js';
import { serveStoredProfilePhoto } from '../controllers/mediaController.js';

const router = Router();

router.get('/', getPublicPortfolio);
router.get('/photo', serveStoredProfilePhoto);

export default router;
