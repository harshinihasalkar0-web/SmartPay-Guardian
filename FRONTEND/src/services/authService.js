// SmartPay Guardian - Authentication Service (API Mock Layer)

import { CURRENT_USER } from '../data/dummyData';

export const authService = {
  /**
   * Simulates PIN validation with a server delay.
   * @param {string} pin - 4-digit PIN
   * @returns {Promise<{success: boolean, user?: typeof CURRENT_USER, error?: string}>}
   */
  async verifyPin(pin) {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (pin === "1234") {
          resolve({
            success: true,
            user: { ...CURRENT_USER }
          });
        } else {
          resolve({
            success: false,
            error: "Invalid 4-digit PIN. Please try again."
          });
        }
      }, 800); // Simulated API latency
    });
  },

  /**
   * Simulates Biometric verification (Face ID / Fingerprint).
   * @param {'FACE_ID' | 'FINGERPRINT'} type - Biometric scan type
   * @returns {Promise<{success: boolean, user?: typeof CURRENT_USER, error?: string}>}
   */
  async verifyBiometrics(type) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mock successful validation
        resolve({
          success: true,
          user: { ...CURRENT_USER }
        });
      }, 1200);
    });
  }
};
