// SmartPay Guardian - AI Security Engine Services (ML Mock Layer)

import prisma from '../config/db.js';

export class AIService {
  /**
   * Evaluates a payment intent using telemetric matching heuristics.
   * @param {string} senderId - User ID initiating transfer
   * @param {string} recipientUpi - Destination UPI address
   * @param {number} amount - Transfer amount
   * @returns {Promise<{
   *   riskScore: number,
   *   scamProbability: number,
   *   trustScore: number,
   *   status: 'SAFE' | 'WRONG_BENEFICIARY' | 'AMOUNT_ANOMALY' | 'SCAM_DETECTED' | 'HIGH_RISK',
   *   reasons: string[],
   *   recommendedRecipient?: { name: string, upiId: string, bankName: string }
   * }>}
   */
  async evaluateTransaction(senderId, recipientUpi, amount) {
    const cleanUpi = recipientUpi.trim().toLowerCase();
    const amt = Number(amount);

    // Initial default scores
    let riskScore = 12;
    let scamProbability = 2;
    let trustScore = 98;
    let status = 'SAFE';
    const reasons = [
      'Transaction verified matching normal activity patterns.',
      'No active screen sharing or biometric bypass detected.',
      'Recipient matches trusted bank profiles.'
    ];
    let recommendedRecipient = null;

    // 1. Scam Database Lookup (e.g. lottery.win99@okicici, sbi.verification.care@okaxis)
    const scamIds = ['lottery.win99@okicici', 'sbi.verification.care@okaxis', 'electricity.bill.pay@okaxis'];
    if (scamIds.includes(cleanUpi)) {
      status = 'SCAM_DETECTED';
      riskScore = cleanUpi.includes('win99') ? 96 : 98;
      scamProbability = riskScore;
      trustScore = 100 - riskScore;
      reasons.length = 0; // Clear default
      reasons.push(
        'Recipient ID registered under reported lottery scam accounts.',
        'AnyDesk/TeamViewer active screen sharing connection running.',
        'Incoming VoIP spoof call matching scam telemarketing patterns detected.',
        'Device location shows active cell tower in Jamtara, Jharkhand while bank profile is in Mumbai.'
      );
      
      return { riskScore, scamProbability, trustScore, status, reasons };
    }

    // 2. spelling anomaly check (Wrong Beneficiary Detection)
    // Check user's saved beneficiaries list for close matches
    const savedBeneficiaries = await prisma.beneficiary.findMany({
      where: { userId: senderId, isDeleted: false }
    });

    for (const b of savedBeneficiaries) {
      const distance = this.levenshteinDistance(cleanUpi, b.upiId);
      // If spelling matches closely (e.g., 1 or 2 letter deviation), suggest correct one
      if (distance > 0 && distance <= 2) {
        status = 'WRONG_BENEFICIARY';
        riskScore = 75;
        scamProbability = 15;
        trustScore = 45;
        reasons.length = 0;
        reasons.push(
          `Spelling deviation of ${distance} character(s) from saved contact "${b.name}".`,
          `This recipient UPI ID (${cleanUpi}) has never been paid by you before.`
        );
        recommendedRecipient = {
          name: b.name,
          upiId: b.upiId,
          bankName: b.bankName || 'State Bank of India'
        };
        
        return { riskScore, scamProbability, trustScore, status, reasons, recommendedRecipient };
      }
    }

    // 3. Amount Anomaly Detection (Extra Zero checker)
    // Check if amount is 10x higher than typical payments
    if (savedBeneficiaries.length > 0) {
      // Find average payment amount across saved payees
      const totalAmount = savedBeneficiaries.reduce((sum, b) => sum + b.lastPaymentAmount, 0);
      const avgPayment = totalAmount / savedBeneficiaries.length || 5000;
      
      if (amt >= avgPayment * 10) {
        status = 'AMOUNT_ANOMALY';
        riskScore = 65;
        scamProbability = 5;
        trustScore = 98;
        reasons.length = 0;
        reasons.push(
          `Payment amount ₹${amt.toLocaleString()} is 10x higher than your average payment (₹${Math.round(avgPayment).toLocaleString()}).`,
          'High behavioral velocity: payment was entered within 4 seconds of opening application.',
          'Possible accidental double-zero entry (e.g. ₹50,000 instead of ₹5,000).'
        );
        
        return { riskScore, scamProbability, trustScore, status, reasons };
      }
    }

    return { riskScore, scamProbability, trustScore, status, reasons };
  }

  /**
   * Helper utility calculating edit distance between string targets
   */
  levenshteinDistance(str1, str2) {
    const track = Array(str2.length + 1).fill(null).map(() =>
      Array(str1.length + 1).fill(null));
    for (let i = 0; i <= str1.length; i += 1) {
      track[0][i] = i;
    }
    for (let j = 0; j <= str2.length; j += 1) {
      track[j][0] = j;
    }
    for (let j = 1; j <= str2.length; j += 1) {
      for (let i = 1; i <= str1.length; i += 1) {
        const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
        track[j][i] = Math.min(
          track[j][i - 1] + 1, // deletion
          track[j - 1][i] + 1, // insertion
          track[j - 1][i - 1] + indicator // substitution
        );
      }
    }
    return track[str2.length][str1.length];
  }
}

export default new AIService();
