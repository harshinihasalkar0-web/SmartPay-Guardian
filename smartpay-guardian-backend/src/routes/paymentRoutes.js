// SmartPay Guardian - Payment processing endpoints routing

import { Router } from 'express';
import paymentController from '../controllers/paymentController.js';
import { protect } from '../middleware/auth.js';
import { validateInitiateTransfer } from '../validators/paymentValidator.js';

const router = Router();

// Secure checkout routes
router.post('/initiate', protect, validateInitiateTransfer, paymentController.initiate);
router.post('/confirm', protect, paymentController.confirm);
router.post('/block', protect, paymentController.block);
router.post('/escrow', protect, paymentController.escrow);

export default router;
