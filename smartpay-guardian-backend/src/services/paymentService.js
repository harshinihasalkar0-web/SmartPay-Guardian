// SmartPay Guardian - Payment processing services

import transactionRepository from '../repositories/transactionRepository.js';
import userRepository from '../repositories/userRepository.js';
import aiService from './aiService.js';
import notificationService from './notificationService.js';
import { BadRequestError, ForbiddenError } from '../utils/errors.js';

export class PaymentService {
  /**
   * Initiates and runs the AI risk pipeline for a transfer.
   */
  async initiateTransfer(senderId, details) {
    const user = await userRepository.findById(senderId);
    if (!user) throw new BadRequestError('User context not found.');

    const amt = Number(details.amount);
    
    // Check limit parameters
    if (user.spentToday + amt > user.dailyLimit) {
      throw new ForbiddenError('Daily transaction limit exceeded.');
    }

    if (user.balance < amt) {
      throw new BadRequestError('Insufficient funds to complete this UPI transfer.');
    }

    // Call AI scanner
    const aiReport = await aiService.evaluateTransaction(senderId, details.upiId, amt);

    // If status is HIGH_RISK, trigger critical emergency account lockdown
    if (aiReport.status === 'HIGH_RISK') {
      await userRepository.setAccountLockStatus(senderId, true);
      // Dispatch emergency notifications to guardians
      await notificationService.dispatchFamilyCircleAlert(
        senderId,
        details.upiId,
        amt,
        'Critical Device Compromise / Spyware overlay active'
      );
      throw new ForbiddenError('CRITICAL THREAT BLOCK: Remote screen share active. State Bank of India account locked.');
    }

    return {
      transactionDetails: {
        upiId: details.upiId,
        name: details.name || details.upiId.split('@')[0],
        amount: amt,
        note: details.note || 'UPI Money Transfer'
      },
      aiReport
    };
  }

  /**
   * Directly executes a verified payment.
   */
  async completeSafeTransfer(senderId, details, aiReport) {
    const txData = {
      senderId,
      title: `Sent to ${details.name}`,
      subtitle: details.note || 'UPI Instant Settlement',
      amount: details.amount,
      status: 'COMPLETED',
      type: 'UPI_PAYMENT'
    };

    return transactionRepository.createWithRisk(txData, aiReport);
  }

  /**
   * Blocks scam transactions, logs records, dispatches familycircle SMS alerts, and files disputes.
   */
  async blockFraudTransfer(senderId, details, aiReport) {
    const txData = {
      senderId,
      title: `Blocked - ${details.name}`,
      subtitle: 'Scam transaction prevented',
      amount: details.amount,
      status: 'BLOCKED',
      type: 'FRAUD_SHIELD'
    };

    const transaction = await transactionRepository.createWithRisk(txData, aiReport);

    // Dispatch Alerts to Family circle
    await notificationService.dispatchFamilyCircleAlert(
      senderId,
      details.name,
      details.amount,
      'Lottery/KYC phishing scam targets'
    );

    return transaction;
  }

  /**
   * Holds transaction in review (Officer Escalation Escrow hold).
   */
  async escrowTransfer(senderId, details, aiReport) {
    const txData = {
      senderId,
      title: `Escrow Hold - ${details.name}`,
      subtitle: 'Officer review pending',
      amount: details.amount,
      status: 'ESCROW_HOLD',
      type: 'UPI_PAYMENT'
    };

    return transactionRepository.createWithRisk(txData, aiReport);
  }
}

export default new PaymentService();
