// SmartPay Guardian - Authentication endpoints routing

import { Router } from 'express';
import authController from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { 
  validateRegister, 
  validateLogin, 
  validateBiometricLogin 
} from '../validators/authValidator.js';

const router = Router();

router.post('/register', validateRegister, authController.register);
router.post('/login', validateLogin, authController.login);
router.post('/biometric-login', validateBiometricLogin, authController.biometricLogin);

// Protected Auth actions
router.get('/me', protect, authController.getCurrentUser);
router.post('/unlock', protect, authController.unlockAccount);

export default router;
