// SmartPay Guardian - Dispute & Escrow Review Data Operations Repository

import prisma from '../config/db.js';

export class DisputeRepository {
  async findById(id) {
    return prisma.dispute.findUnique({
      where: { id },
      include: {
        transaction: {
          include: { riskAssessment: true }
        },
        reporter: {
          select: { name: true, phone: true, upiId: true }
        },
        officerReviews: {
          include: {
            reviewer: {
              select: { name: true, role: true }
            }
          }
        }
      }
    });
  }

  async findByCaseId(caseId) {
    return prisma.dispute.findUnique({
      where: { caseId },
      include: {
        officerReviews: true
      }
    });
  }

  async findManyByUser(reporterId) {
    return prisma.dispute.findMany({
      where: { reporterId },
      orderBy: { createdAt: 'desc' }
    });
  }

  async findManyEscrowsPending() {
    return prisma.dispute.findMany({
      where: {
        status: 'IN_REVIEW'
      },
      orderBy: { createdAt: 'desc' },
      include: {
        reporter: {
          select: { name: true, upiId: true, phone: true }
        },
        transaction: {
          include: { riskAssessment: true }
        }
      }
    });
  }

  async create(disputeData) {
    return prisma.dispute.create({
      data: disputeData
    });
  }

  /**
   * Resolves or rejects an escrow dispute, logging the review audit trail and adjusting funds.
   */
  async resolveWithOfficerReview(disputeId, reviewData) {
    return prisma.$transaction(async (tx) => {
      // 1. Create Officer Review Audit
      const review = await tx.officerReview.create({
        data: {
          disputeId,
          reviewerId: reviewData.reviewerId,
          recommendation: reviewData.recommendation,
          decision: reviewData.decision,
          comment: reviewData.comment
        }
      });

      // 2. Update Dispute details
      const dispute = await tx.dispute.update({
        where: { id: disputeId },
        data: {
          status: reviewData.decision === 'APPROVE' ? 'RESOLVED' : 'REJECTED',
          recoveryStage: reviewData.decision === 'APPROVE' ? 'RECLAIMED' : 'FUNDS_FROZEN'
        }
      });

      // 3. Update parent transaction status
      const txStatus = reviewData.decision === 'APPROVE' ? 'COMPLETED' : 'CANCELLED';
      const originalTx = await tx.transaction.update({
        where: { id: dispute.transactionId },
        data: { status: txStatus }
      });

      // 4. Return money back to customer if REJECTED (Escrow block)
      if (reviewData.decision === 'REJECT') {
        await tx.user.update({
          where: { id: dispute.reporterId },
          data: {
            balance: {
              increment: originalTx.amount // Refund original transfer amount
            },
            spentToday: {
              decrement: originalTx.amount
            }
          }
        });
      }

      return { dispute, review };
    });
  }
}

export default new DisputeRepository();
