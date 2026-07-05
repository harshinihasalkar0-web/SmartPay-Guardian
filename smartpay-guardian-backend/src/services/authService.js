// SmartPay Guardian - Authentication Services

import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import userRepository from '../repositories/userRepository.js';
import prisma from '../config/db.js';
import { BadRequestError, UnauthorizedError, ConflictError } from '../utils/errors.js';

export class AuthService {
  /**
   * Performs standard YONO login checks.
   */
  async login(email, password) {
    const user = await userRepository.findByEmail(email);
    if (!user || user.isDeleted) {
      throw new UnauthorizedError('Invalid credentials. Access Denied.');
    }

    const isValidPassword = await bcrypt.compare(password, user.passwordHash);
    if (!isValidPassword) {
      throw new UnauthorizedError('Invalid credentials. Access Denied.');
    }

    if (user.isLocked) {
      throw new UnauthorizedError('This account is locked due to security anomalies. Resubmit Face ID.');
    }

    const tokens = this.generateTokens(user);
    return { user: this.sanitizeUser(user), tokens };
  }

  /**
   * Biometric login simulation (Face ID / Fingerprint verification)
   */
  async biometricLogin(phone, deviceId) {
    const user = await userRepository.findByPhone(phone);
    if (!user || user.isDeleted) {
      throw new UnauthorizedError('No user matched with this biometric profile.');
    }

    // Verify Device is registered
    const device = await prisma.trustedDevice.findFirst({
      where: { userId: user.id, deviceId }
    });

    if (!device) {
      throw new UnauthorizedError('Unregistered device attempting biometric sign-in.');
    }

    // Update last active
    await prisma.trustedDevice.update({
      where: { id: device.id },
      data: { lastActiveAt: new Date() }
    });

    // Account locks bypass block (Biometrics release lockout)
    if (user.isLocked) {
      await userRepository.setAccountLockStatus(user.id, false);
      user.isLocked = false;
    }

    const tokens = this.generateTokens(user);
    return { user: this.sanitizeUser(user), tokens };
  }

  async registerUser(userData) {
    const existingEmail = await userRepository.findByEmail(userData.email);
    if (existingEmail) {
      throw new ConflictError('Email already registered.');
    }

    const existingPhone = await userRepository.findByPhone(userData.phone);
    if (existingPhone) {
      throw new ConflictError('Phone number already registered.');
    }

    const passwordHash = await bcrypt.hash(userData.password, 10);
    
    // Auto generate an SBI UPI ID based on name
    const upiId = `${userData.name.toLowerCase().replace(/\s+/g, '')}@odsbi`;

    const user = await userRepository.create({
      email: userData.email,
      phone: userData.phone,
      passwordHash,
      name: userData.name,
      role: userData.role || 'CUSTOMER',
      balance: userData.balance || 85000.0,
      upiId,
      dailyLimit: userData.dailyLimit || 100000.0
    });

    const tokens = this.generateTokens(user);
    return { user: this.sanitizeUser(user), tokens };
  }

  async registerDevice(userId, deviceDetails) {
    const existingDevice = await prisma.trustedDevice.findUnique({
      where: { deviceId: deviceDetails.deviceId }
    });

    if (existingDevice) {
      return prisma.trustedDevice.update({
        where: { deviceId: deviceDetails.deviceId },
        data: {
          ipAddress: deviceDetails.ipAddress,
          lastActiveAt: new Date()
        }
      });
    }

    return prisma.trustedDevice.create({
      data: {
        userId,
        deviceId: deviceDetails.deviceId,
        deviceName: deviceDetails.deviceName,
        ipAddress: deviceDetails.ipAddress
      }
    });
  }

  generateTokens(user) {
    const accessToken = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRY }
    );

    const refreshToken = jwt.sign(
      { id: user.id },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: process.env.JWT_REFRESH_EXPIRY }
    );

    return { accessToken, refreshToken };
  }

  sanitizeUser(user) {
    return {
      id: user.id,
      email: user.email,
      phone: user.phone,
      name: user.name,
      role: user.role,
      balance: user.balance,
      upiId: user.upiId,
      dailyLimit: user.dailyLimit,
      spentToday: user.spentToday,
      isLocked: user.isLocked
    };
  }
}

export default new AuthService();
