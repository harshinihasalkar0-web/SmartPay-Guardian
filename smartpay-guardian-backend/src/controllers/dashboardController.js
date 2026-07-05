// SmartPay Guardian - Dashboard and Account data controller

import transactionRepository from '../repositories/transactionRepository.js';
import beneficiaryRepository from '../repositories/beneficiaryRepository.js';
import notificationService from '../services/notificationService.js';
import prisma from '../config/db.js';
import { formatResponse } from '../utils/responseFormatter.js';
import { BadRequestError } from '../utils/errors.js';

export class DashboardController {
  async getDashboardSummary(req, res, next) {
    try {
      const recentTransactions = await transactionRepository.findRecentBySender(req.user.id, 5);
      
      const summary = {
        name: req.user.name,
        upiId: req.user.upiId,
        balance: req.user.balance,
        dailyLimit: req.user.dailyLimit,
        spentToday: req.user.spentToday,
        isLocked: req.user.isLocked,
        recentTransactions
      };

      res.status(200).json(
        formatResponse('Dashboard summary retrieved successfully.', summary)
      );
    } catch (error) {
      next(error);
    }
  }

  // == Beneficiary handlers ==
  async getBeneficiaries(req, res, next) {
    try {
      const list = await beneficiaryRepository.findManyByUser(req.user.id);
      res.status(200).json(
        formatResponse('Trusted payee list retrieved.', list)
      );
    } catch (error) {
      next(error);
    }
  }

  async createBeneficiary(req, res, next) {
    try {
      const { name, upiId, accountNo, ifsc, bankName } = req.body;
      
      // Prevent adding duplicate UPI details
      const existing = await beneficiaryRepository.findByUserAndUpi(req.user.id, upiId);
      if (existing && !existing.isDeleted) {
        throw new BadRequestError('This UPI address has already been registered in your trusted payee list.');
      }

      const beneficiaryData = {
        userId: req.user.id,
        name,
        upiId,
        accountNo,
        ifsc,
        bankName,
        trustScore: 95, // Default trust score
        scamProbability: 1
      };

      const result = await beneficiaryRepository.create(beneficiaryData);
      res.status(201).json(
        formatResponse('Trusted payee added successfully.', result)
      );
    } catch (error) {
      next(error);
    }
  }

  async deleteBeneficiary(req, res, next) {
    try {
      const { id } = req.params;
      await beneficiaryRepository.softDelete(id);
      res.status(200).json(
        formatResponse('Beneficiary deleted successfully.', null)
      );
    } catch (error) {
      next(error);
    }
  }

  // == Notifications handlers ==
  async getNotifications(req, res, next) {
    try {
      const alerts = await notificationService.getUserNotifications(req.user.id);
      res.status(200).json(
        formatResponse('Security alerts feed retrieved.', alerts)
      );
    } catch (error) {
      next(error);
    }
  }

  async markNotificationRead(req, res, next) {
    try {
      const { id } = req.params;
      await notificationService.markAsRead(req.user.id, id);
      res.status(200).json(
        formatResponse('Alert status marked as read.', null)
      );
    } catch (error) {
      next(error);
    }
  }
}

export default new DashboardController();
