// SmartPay Guardian - Payment Services (API Mock Layer)

import { RECENT_TRANSACTIONS } from '../data/dummyData';

// Maintain a mutable list in-memory to simulate db updates
let currentTransactions = [...RECENT_TRANSACTIONS];

export const paymentService = {
  /**
   * Fetch all user transactions.
   * @returns {Promise<Array<typeof RECENT_TRANSACTIONS[0]>>}
   */
  async getTransactions() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(currentTransactions);
      }, 400);
    });
  },

  /**
   * Process a direct, safe UPI payment.
   * @param {Object} details - transfer configuration { amount, upiId, name, note }
   * @returns {Promise<{success: boolean, transactionId: string, balance: number}>}
   */
  async executePayment(details) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const txId = 'TXN-' + Math.floor(100000 + Math.random() * 900000);
        const newTx = {
          id: txId,
          title: `Sent to ${details.name}`,
          subtitle: details.note || 'UPI Money Transfer',
          amount: -Math.abs(Number(details.amount)),
          timestamp: 'Just Now',
          status: 'COMPLETED',
          type: 'UPI_PAYMENT',
          aiStatus: 'SAFE',
          aiRiskScore: details.riskScore || 5,
        };

        currentTransactions = [newTx, ...currentTransactions];
        
        resolve({
          success: true,
          transactionId: txId,
          newTransaction: newTx
        });
      }, 1000);
    });
  },

  /**
   * Block and register a flagged transaction.
   * @param {Object} details
   * @returns {Promise<{success: boolean, transactionId: string}>}
   */
  async blockTransaction(details) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const txId = 'TXN-BLK-' + Math.floor(100000 + Math.random() * 900000);
        const newTx = {
          id: txId,
          title: `Blocked - ${details.name}`,
          subtitle: 'Prevented scam payment',
          amount: -Math.abs(Number(details.amount)),
          timestamp: 'Just Now',
          status: 'BLOCKED',
          type: 'FRAUD_SHIELD',
          aiStatus: 'BLOCKED',
          aiRiskScore: details.riskScore || 96,
        };

        currentTransactions = [newTx, ...currentTransactions];

        resolve({
          success: true,
          transactionId: txId,
          newTransaction: newTx
        });
      }, 800);
    });
  }
};
