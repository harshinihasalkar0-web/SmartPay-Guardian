// SmartPay Guardian - Fraud Incident Recovery Service (API Mock Layer)

import { INCIDENT_TICKETS } from '../data/dummyData';

let activeTickets = [...INCIDENT_TICKETS];

export const recoveryService = {
  /**
   * Retrieves all filed and tracked complaints.
   * @returns {Promise<Array<typeof INCIDENT_TICKETS[0]>>}
   */
  async getIncidents() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(activeTickets);
      }, 500);
    });
  },

  /**
   * Generates a dynamic pre-filled complaint form for SBI and NCIIPC.
   * @param {Object} details - { transactionId, recipientUpi, name, amount }
   * @returns {Promise<Object>} Prefilled complaint payload
   */
  async generatePrefilledForm(details) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          accountDebited: 'SBI Current ...4892',
          transactionId: details.transactionId || 'TXN-' + Math.floor(100000 + Math.random() * 900000),
          receiverUpi: details.upiId,
          receiverName: details.name,
          amount: Number(details.amount),
          incidentType: 'Impersonation Scam / Remote Access Fraud',
          evidenceLogs: 'AI Protection Core flagged active screen-sharing software (AnyDesk) and active VoIP scam call during entry. Location telemetry showed recipient in Jamtara, Jharkhand.',
          status: 'DRAFT'
        });
      }, 400);
    });
  },

  /**
   * Submits a complaint form to the SBI Cyber Fraud division and national portals.
   * @param {Object} form
   * @returns {Promise<{success: boolean, caseId: string, ticket: Object}>}
   */
  async submitComplaint(form) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const caseId = 'SBI-REF-' + new Date().getFullYear() + '-' + Math.floor(10000 + Math.random() * 90000);
        const newTicket = {
          caseId,
          date: '05 July 2026',
          threatType: form.incidentType,
          targetRecipient: form.receiverUpi,
          targetName: form.receiverName,
          amount: form.amount,
          status: 'IN_REVIEW',
          recoveryStage: 'FUNDS_FROZEN',
          prefilledData: {
            accountDebited: form.accountDebited,
            receiverBank: 'ICICI Bank (Escrow Hold)',
            complaintType: 'UPI Fraudulent Transaction',
            supportingEvidence: form.evidenceLogs
          }
        };

        activeTickets = [newTicket, ...activeTickets];

        resolve({
          success: true,
          caseId,
          ticket: newTicket
        });
      }, 1200);
    });
  }
};
