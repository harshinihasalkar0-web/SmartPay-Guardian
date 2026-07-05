// SmartPay Guardian - Recovery and escrow auditing endpoints routing

import { Router } from 'express';
import recoveryController from '../controllers/recoveryController.js';
import { protect, restrictTo } from '../middleware/auth.js';
import { validateDisputeClaim } from '../validators/paymentValidator.js';

const router = Router();

// Customer Dispute routes
router.get('/disputes', protect, recoveryController.getDisputes);
router.post('/disputes', protect, validateDisputeClaim, recoveryController.submitClaim);

// Officer Operations Dashboard routes
router.get('/officer/cases', protect, restrictTo('OFFICER', 'ADMIN'), recoveryController.getEscrowCases);
router.post('/officer/cases/:disputeId/review', protect, restrictTo('OFFICER', 'ADMIN'), recoveryController.reviewCase);

export default router;
