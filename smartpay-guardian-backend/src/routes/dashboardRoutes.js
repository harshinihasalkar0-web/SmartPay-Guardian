// SmartPay Guardian - Dashboard and Account operations endpoints routing

import { Router } from 'express';
import dashboardController from '../controllers/dashboardController.js';
import { protect } from '../middleware/auth.js';

const router = Router();

// Account statistics
router.get('/summary', protect, dashboardController.getDashboardSummary);

// Payee Contacts configuration
router.get('/beneficiaries', protect, dashboardController.getBeneficiaries);
router.post('/beneficiaries', protect, dashboardController.createBeneficiary);
router.delete('/beneficiaries/:id', protect, dashboardController.deleteBeneficiary);

// User warning feeds
router.get('/notifications', protect, dashboardController.getNotifications);
router.post('/notifications/:id/read', protect, dashboardController.markNotificationRead);

export default router;
