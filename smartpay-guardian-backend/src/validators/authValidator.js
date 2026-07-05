// SmartPay Guardian - Authentication Input Validators

import { body } from 'express-validator';
import { validateRequest } from '../middleware/validation.js';

export const validateRegister = [
  body('email')
    .isEmail().withMessage('Please supply a valid email address.')
    .normalizeEmail(),
  body('phone')
    .isLength({ min: 10, max: 15 }).withMessage('Phone number must contain between 10 to 15 digits.'),
  body('name')
    .trim().notEmpty().withMessage('User full name is required.'),
  body('password')
    .isLength({ min: 6 }).withMessage('Password must contain at least 6 characters.'),
  validateRequest
];

export const validateLogin = [
  body('email')
    .isEmail().withMessage('Please supply a valid email address.')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Security password is required.'),
  validateRequest
];

export const validateBiometricLogin = [
  body('phone')
    .notEmpty().withMessage('User phone number is required.'),
  body('deviceId')
    .notEmpty().withMessage('Trusted device ID is required.'),
  body('deviceName')
    .notEmpty().withMessage('Device descriptor name is required.'),
  body('ipAddress')
    .notEmpty().withMessage('Source IP address is required.'),
  validateRequest
];
