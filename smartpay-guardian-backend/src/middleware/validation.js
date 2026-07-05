// SmartPay Guardian - Validator result binder middleware

import { validationResult } from 'express-validator';
import { formatResponse } from '../utils/responseFormatter.js';

/**
 * Validates request schemas and returns standard envelope errors if invalid
 */
export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const errorMsg = errors.array().map(err => err.msg).join(' ');
    
    return res.status(400).json(
      formatResponse(
        errorMsg || 'Invalid parameters supplied.',
        errors.mapped(),
        false
      )
    );
  }
  
  next();
};

export default validateRequest;
