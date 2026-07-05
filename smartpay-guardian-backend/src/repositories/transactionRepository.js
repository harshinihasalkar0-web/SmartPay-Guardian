// SmartPay Guardian - Transaction & Assessment Data Operations Repository

import prisma from '../config/db.js';

export class TransactionRepository {
  async findById(id) {
    return prisma.transaction.findUnique({
      where: { id },
      include: {
        riskAssessment: true,
        sender: {
          select: { name: true, upiId: true }
        }
      }
    });
  }

  async findRecentBySender(senderId, limit = 10) {
    return prisma.transaction.findMany({
      where: { senderId },
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: {
        riskAssessment: true
      }
    });
  }

  /**
   * Executes a transaction write alongside its AI risk assessment in a secure db transaction.
   */
  async createWithRisk(txData, riskData) {
    return prisma.$transaction(async (tx) => {
      // 1. Create Transaction
      const transaction = await tx.transaction.create({
        data: {
          senderId: txData.senderId,
          title: txData.title,
          subtitle: txData.subtitle,
          amount: txData.amount,
          status: txData.status,
          type: txData.type,
          aiRiskScore: riskData.riskScore
        }
      });

      // 2. Create Risk Assessment
      const risk = await tx.riskAssessment.create({
        data: {
          transactionId: transaction.id,
          riskScore: riskData.riskScore,
          scamProbability: riskData.scamProbability,
          trustScore: riskData.trustScore,
          status: riskData.status,
          reasons: riskData.reasons
        }
      });

      // 3. Deduct balance from user if COMPLETED
      if (txData.status === 'COMPLETED') {
        await tx.user.update({
          where: { id: txData.senderId },
          data: {
            balance: {
              decrement: Math.abs(txData.amount)
            },
            spentToday: {
              increment: Math.abs(txData.amount)
            }
          }
        });
      }

      return {
        ...transaction,
        riskAssessment: risk
      };
    });
  }

  async updateStatus(id, status) {
    return prisma.transaction.update({
      where: { id },
      data: { status }
    });
  }
}

export default new TransactionRepository();
