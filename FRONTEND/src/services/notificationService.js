// SmartPay Guardian - Notification & Guard Circle Service (API Mock Layer)

import { FAMILY_CIRCLE_CONTACTS } from '../data/dummyData';

let alertLogs = [
  {
    id: 'l1',
    timestamp: '03 July 2026, 04:30 PM',
    type: 'HIGH_RISK_SHIELD',
    message: 'Aditya triggered SBI Emergency Lock. App sessions terminated.',
    recipients: ['Vijay Sharma', 'Sharda Sharma'],
    status: 'DELIVERED'
  }
];

export const notificationService = {
  /**
   * Retrieves log of sent safety circle alerts.
   * @returns {Promise<Array<typeof alertLogs[0]>>}
   */
  async getAlertLogs() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(alertLogs);
      }, 300);
    });
  },

  /**
   * Dispatches emergency alert messages to user's Family Safety Circle.
   * @param {string} recipientName - Name of scam recipient
   * @param {number} amount - Flagged transaction amount
   * @param {string} threatType - e.g. "KYC Phishing scam"
   * @returns {Promise<{success: boolean, alertId: string, log: Object}>}
   */
  async dispatchFamilyAlert(recipientName, amount, threatType) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const alertId = 'ALT-' + Math.floor(1000 + Math.random() * 9000);
        const activeGuardians = FAMILY_CIRCLE_CONTACTS.filter(c => c.status === 'ACTIVE').map(c => c.name);
        
        const newLog = {
          id: alertId,
          timestamp: 'Just Now',
          type: 'SCAM_WARNING_DISPATCHED',
          message: `URGENT: SmartPay Guardian intercepted a suspected scam transfer of ₹${amount.toLocaleString()} by Aditya to "${recipientName}" (${threatType}). SBI account paused.`,
          recipients: activeGuardians,
          status: 'SENT'
        };

        alertLogs = [newLog, ...alertLogs];

        resolve({
          success: true,
          alertId,
          log: newLog
        });
      }, 1000);
    });
  }
};
