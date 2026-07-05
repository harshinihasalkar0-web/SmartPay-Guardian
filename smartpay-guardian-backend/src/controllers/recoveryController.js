// SmartPay Guardian - Dispute Recovery & Escrow review controller

import recoveryService from '../services/recoveryService.js';
import { formatResponse } from '../utils/responseFormatter.js';
import { ForbiddenError } from '../utils/errors.js';

export class RecoveryController {
  async getDisputes(req, res, next) {
    try {
      const disputes = await recoveryService.getDisputesForUser(req.user.id);
      res.status(200).json(
        formatResponse('User dispute disputes retrieved.', disputes)
      );
    } catch (error) {
      next(error);
    }
  }

  async submitClaim(req, res, next) {
    try {
      const dispute = await recoveryService.submitClaim(req.user.id, req.body);
      res.status(201).json(
        formatResponse('Fraud claim submitted and assets frozen in escrow.', dispute)
      );
    } catch (error) {
      next(error);
    }
  }

  // == Officer Dashboards ==
  async getEscrowCases(req, res, next) {
    try {
      const cases = await recoveryService.getPendingEscrows();
      res.status(200).json(
        formatResponse('Flagged escrow review queue retrieved.', cases)
      );
    } catch (error) {
      next(error);
    }
  }

  async reviewCase(req, res, next) {
    try {
      const { disputeId } = req.params;
      const { decision, recommendation, comment } = req.body;
      
      const result = await recoveryService.reviewEscrowHold(req.user.id, disputeId, {
        decision,
        recommendation,
        comment
      });

      res.status(200).json(
        formatResponse(`Escrow review complete. Status: ${decision === 'APPROVE' ? 'RELEASED' : 'CANCELLED & REFUNDED'}`, result)
      );
    } catch (error) {
      next(error);
    }
  }
}

export default new RecoveryController();
