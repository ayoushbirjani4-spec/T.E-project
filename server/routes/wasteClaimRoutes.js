import { Router } from 'express';
import {
  createWasteClaim,
  getAllWasteClaims,
  getMyWasteClaims,
  updateWasteClaimStatus,
} from '../controllers/wasteClaimController.js';
import { adminOnly, optionalAuth, protect } from '../middleware/auth.js';

const router = Router();

router.post('/', optionalAuth, createWasteClaim);
router.get('/mine', protect, getMyWasteClaims);
router.get('/', protect, adminOnly, getAllWasteClaims);
router.patch('/:id/status', protect, adminOnly, updateWasteClaimStatus);

export default router;
