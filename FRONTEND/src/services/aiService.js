// SmartPay Guardian - AI Intent & Risk Analysis Service (API Mock Layer)

import { SAVED_BENEFICIARIES, SCAM_DATABASE } from '../data/dummyData';

export const aiService = {
  /**
   * Evaluates payment intent and details against telemetry databases
   * @param {string} upiId - Recipient UPI Address
   * @param {number} amount - Input Amount
   * @param {Object} activeDemoOverride - Current demo state trigger
   * @returns {Promise<{
   *   riskScore: number,
   *   scamProbability: number,
   *   trustScore: number,
   *   status: 'SAFE' | 'WRONG_BENEFICIARY' | 'AMOUNT_ANOMALY' | 'SCAM_DETECTED' | 'HIGH_RISK',
   *   reasons: string[],
   *   recommendedRecipient?: Object
   * }>}
   */
  async analyzeTransaction(upiId, amount, activeDemoOverride = null) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const amt = Number(amount);

        // 1. Check Demo Overrides (highest priority for presenting flows)
        if (activeDemoOverride) {
          if (activeDemoOverride === 'WRONG_BENEFICIARY') {
            const target = SAVED_BENEFICIARIES.find(b => b.id === 'b1'); // Rohan Verma
            resolve({
              riskScore: 78,
              scamProbability: 15,
              trustScore: 45,
              status: 'WRONG_BENEFICIARY',
              reasons: [
                'Name mismatch: Entered "Rohan Varma" but registry matches "Rohan Verma".',
                'UPI ID misspelling detected (rohan.vermaa@okaxis).',
                'This recipient UPI ID has never been paid by you before.'
              ],
              recommendedRecipient: target
            });
            return;
          }

          if (activeDemoOverride === 'AMOUNT_ANOMALY') {
            resolve({
              riskScore: 65,
              scamProbability: 5,
              trustScore: 98,
              status: 'AMOUNT_ANOMALY',
              reasons: [
                `Payment amount ₹${amt.toLocaleString()} is 10x higher than your average payment to this recipient (₹5,000).`,
                'High behavioral velocity: payment was entered within 4 seconds of opening application.',
                'Possible accidental double-zero entry (₹50,000 instead of ₹5,000).'
              ]
            });
            return;
          }

          if (activeDemoOverride === 'SCAM_DETECTED') {
            resolve({
              riskScore: 96,
              scamProbability: 96,
              trustScore: 18,
              status: 'SCAM_DETECTED',
              reasons: [
                'Recipient ID registered under reported lottery scam accounts.',
                'AnyDesk/TeamViewer active screen sharing connection running.',
                'Incoming VoIP spoof call matching scam telemarketing patterns detected.',
                'Device location shows active cell tower in Jamtara, Jharkhand while bank profile is in Mumbai.'
              ]
            });
            return;
          }

          if (activeDemoOverride === 'HIGH_RISK') {
            resolve({
              riskScore: 98,
              scamProbability: 98,
              trustScore: 8,
              status: 'HIGH_RISK',
              reasons: [
                'Critical device compromise: Malware screen overlay detected.',
                'UPI registry reports 1,200+ scam complaints against this merchant address.',
                'Simultaneous active phone call with blacklisted voice signature.'
              ]
            });
            return;
          }

          if (activeDemoOverride === 'SAFE') {
            resolve({
              riskScore: 12,
              scamProbability: 1,
              trustScore: 98,
              status: 'SAFE',
              reasons: [
                'Recipient found in trusted contact list.',
                'Known payment terminal, matching past 42 successful events.',
                'Verified secure location & device biometrics match.'
              ]
            });
            return;
          }
        }

        // 2. Real Logic Fallback (if no active demo override is active)
        // Check scam database
        const cleanUpi = upiId.trim().toLowerCase();
        const scamMatch = SCAM_DATABASE.find(s => s.upiId.toLowerCase() === cleanUpi);
        if (scamMatch) {
          resolve({
            riskScore: scamMatch.riskScore,
            scamProbability: scamMatch.riskScore,
            trustScore: scamMatch.trustScore,
            status: 'SCAM_DETECTED',
            reasons: scamMatch.reasons
          });
          return;
        }

        // Check wrong beneficiary spelling comparison
        // Rohan Verma case
        if (cleanUpi.includes('rohan.vermaa') || cleanUpi === 'rohan.varma@okaxis') {
          const target = SAVED_BENEFICIARIES.find(b => b.id === 'b1');
          resolve({
            riskScore: 75,
            scamProbability: 10,
            trustScore: 40,
            status: 'WRONG_BENEFICIARY',
            reasons: [
              'Spelling deviation of 1 character from saved contact "Rohan Verma".',
              'First time paying this specific address (rohan.vermaa@okaxis).'
            ],
            recommendedRecipient: target
          });
          return;
        }

        // Check amount anomaly (Average is typically 5000)
        if (amt >= 50000) {
          resolve({
            riskScore: 68,
            scamProbability: 4,
            trustScore: 95,
            status: 'AMOUNT_ANOMALY',
            reasons: [
              `Entered amount ₹${amt.toLocaleString()} exceeds average payment size (₹5,000) by 10x.`,
              'Verify if you intended to input an extra digit or zero.'
            ]
          });
          return;
        }

        // Default Safe Response
        resolve({
          riskScore: 12,
          scamProbability: 2,
          trustScore: 98,
          status: 'SAFE',
          reasons: [
            'Payment verified matching normal activity patterns.',
            'No active screen sharing or biometric bypass detected.',
            'Recipient matches trusted bank profiles.'
          ]
        });
      }, 1500); // UI spinner scanner delay
    });
  }
};
