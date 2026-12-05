import { Router } from 'express';
import { getAdminOverview, getPublicImpactSummary } from '../controllers/analyticsController.js';
import { adminOnly, protect } from '../middleware/auth.js';

const router = Router();

router.get('/impact', getPublicImpactSummary);
router.get('/admin', protect, adminOnly, getAdminOverview);

export default router;
