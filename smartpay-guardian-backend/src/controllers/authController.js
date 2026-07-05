// SmartPay Guardian - Authentication Controller

import authService from '../services/authService.js';
import userRepository from '../repositories/userRepository.js';
import { formatResponse } from '../utils/responseFormatter.js';

export class AuthController {
  async register(req, res, next) {
    try {
      const result = await authService.registerUser(req.body);
      
      // Auto register active device details if provided
      if (req.body.deviceId) {
        await authService.registerDevice(result.user.id, {
          deviceId: req.body.deviceId,
          deviceName: req.body.deviceName || 'Primary Handset',
          ipAddress: req.ip || '127.0.0.1'
        });
      }

      res.status(201).json(
        formatResponse('User registered successfully.', result)
      );
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const { email, password, deviceId, deviceName } = req.body;
      const result = await authService.login(email, password);

      // Register device details on successful credentials check
      if (deviceId) {
        await authService.registerDevice(result.user.id, {
          deviceId,
          deviceName: deviceName || 'Primary Handset',
          ipAddress: req.ip || '127.0.0.1'
        });
      }

      res.status(200).json(
        formatResponse('Authentication successful.', result)
      );
    } catch (error) {
      next(error);
    }
  }

  async biometricLogin(req, res, next) {
    try {
      const { phone, deviceId, deviceName, ipAddress } = req.body;
      const result = await authService.biometricLogin(phone, deviceId);

      res.status(200).json(
        formatResponse('Biometric authentication verified.', result)
      );
    } catch (error) {
      next(error);
    }
  }

  async getCurrentUser(req, res, next) {
    try {
      const user = await userRepository.findById(req.user.id);
      res.status(200).json(
        formatResponse('User profile retrieved.', authService.sanitizeUser(user))
      );
    } catch (error) {
      next(error);
    }
  }

  async unlockAccount(req, res, next) {
    try {
      const user = await userRepository.setAccountLockStatus(req.user.id, false);
      res.status(200).json(
        formatResponse('Account security lock released.', authService.sanitizeUser(user))
      );
    } catch (error) {
      next(error);
    }
  }
}

export default new AuthController();
