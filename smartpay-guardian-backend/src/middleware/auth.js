// SmartPay Guardian - Authentication & Authorization Guards

import jwt from 'jsonwebtoken';
import prisma from '../config/db.js';
import { UnauthorizedError, ForbiddenError } from '../utils/errors.js';

/**
 * Protect routes - Decodes JWT and attaches authenticated user context
 */
export const protect = async (req, res, next) => {
  try {
    let token;
    
    // Check Authorization header for Bearer token
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return next(new UnauthorizedError('Sign in to access this resource.'));
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Check if user still exists in database
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: {
        id: true,
        email: true,
        phone: true,
        name: true,
        role: true,
        balance: true,
        upiId: true,
        dailyLimit: true,
        spentToday: true,
        isLocked: true,
        isDeleted: true
      }
    });

    if (!user || user.isDeleted) {
      return next(new UnauthorizedError('The user matching this session token no longer exists.'));
    }

    // Check if account is frozen
    if (user.isLocked && req.baseUrl !== '/api/auth') {
      return next(new ForbiddenError('This banking account is temporarily locked due to security anomalies. Resubmit Face ID credentials to recover access.'));
    }

    // Bind user profile to request context
    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

/**
 * Restrict access to designated roles (e.g. CUSTOMER, OFFICER, ADMIN)
 * @param {...string} roles 
 */
export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new ForbiddenError('You do not possess the officer permissions required to view this dataset.'));
    }
    next();
  };
};
