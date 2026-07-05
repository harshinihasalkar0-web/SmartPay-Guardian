// SmartPay Guardian - Payment Input Validators

import { body } from 'express-validator';
import { validateRequest } from '../middleware/validation.js';

export const validateInitiateTransfer = [
  body('upiId')
    .trim()
    .notEmpty().withMessage('Recipient UPI ID is required.')
    .custom((val) => val.includes('@')).withMessage('Invalid UPI address format (must contain @).'),
  body('amount')
    .isFloat({ min: 1 }).withMessage('Transfer amount must be a positive number greater than 0.'),
  body('note')
    .optional()
    .trim(),
  validateRequest
];

export const validateDisputeClaim = [
  body('transactionId')
    .isUUID().withMessage('Valid UUID transactionId reference is required.'),
  body('receiverUpi')
    .trim().notEmpty().withMessage('Receiver UPI ID is required.'),
  body('receiverName')
    .trim().notEmpty().withMessage('Receiver name is required.'),
  body('amount')
    .isFloat({ min: 1 }).withMessage('Dispute amount must be greater than 0.'),
  body('incidentType')
    .trim().notEmpty().withMessage('Incident classification is required.'),
  validateRequest
];
