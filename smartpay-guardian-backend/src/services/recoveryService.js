// SmartPay Guardian - Fraud recovery and officer dashboard services

import disputeRepository from '../repositories/disputeRepository.js';
import transactionRepository from '../repositories/transactionRepository.js';
import { BadRequestError, NotFoundError } from '../utils/errors.js';

export class RecoveryService {
  async getDisputesForUser(userId) {
    return disputeRepository.findManyByUser(userId);
  }

  async getPendingEscrows() {
    return disputeRepository.findManyEscrowsPending();
  }

  /**
   * Submits a prefilled scam dispute ticket.
   */
  async submitClaim(userId, data) {
    const transaction = await transactionRepository.findById(data.transactionId);
    if (!transaction) throw new NotFoundError('Transaction reference not found.');

    // Generate unique Case ID reference
    const caseId = `SBI-REF-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

    const dispute = await disputeRepository.create({
      transactionId: data.transactionId,
      reporterId: userId,
      caseId,
      incidentType: data.incidentType || 'Impersonation Scam',
      debitAccount: data.debitAccount || 'SBI Current account',
      receiverBank: data.receiverBank || 'ICICI Bank',
      receiverUpi: data.receiverUpi,
      receiverName: data.receiverName,
      amount: Number(data.amount),
      status: 'IN_REVIEW',
      recoveryStage: 'FUNDS_FROZEN',
      evidenceLogs: data.evidenceLogs || 'AI Protection flagged active telemetry screen-sharing overlays.'
    });

    return dispute;
  }

  /**
   * Officer decision handling: releases escrow hold (APPROVE) or refunds customer (REJECT).
   */
  async reviewEscrowHold(officerId, disputeId, reviewData) {
    const dispute = await disputeRepository.findById(disputeId);
    if (!dispute) throw new NotFoundError('Dispute escrow ticket not found.');
    if (dispute.status !== 'IN_REVIEW') {
      throw new BadRequestError('This dispute ticket has already been audited.');
    }

    const payload = {
      reviewerId: officerId,
      recommendation: reviewData.recommendation || 'Block & Reclaim Funds',
      decision: reviewData.decision, // 'APPROVE' or 'REJECT'
      comment: reviewData.comment || 'Audited matching user transaction patterns.'
    };

    return disputeRepository.resolveWithOfficerReview(disputeId, payload);
  }
}

export default new RecoveryService();
