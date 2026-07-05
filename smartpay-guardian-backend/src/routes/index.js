// SmartPay Guardian - Unified API Router Index

import { Router } from 'express';
import authRoutes from './authRoutes.js';
import paymentRoutes from './paymentRoutes.js';
import recoveryRoutes from './recoveryRoutes.js';
import dashboardRoutes from './dashboardRoutes.js';
import { formatResponse } from '../utils/responseFormatter.js';

const router = Router();

// Health check route
router.get('/health', (req, res) => {
  res.status(200).json(
    formatResponse('SmartPay Guardian API is healthy and operational.', {
      uptime: process.uptime(),
      timestamp: new Date().toISOString()
    })
  );
});

// Module bindings
router.use('/auth', authRoutes);
router.use('/payments', paymentRoutes);
router.use('/recovery', recoveryRoutes);
router.use('/dashboard', dashboardRoutes);

export default router;
