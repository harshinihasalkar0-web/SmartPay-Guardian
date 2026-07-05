// SmartPay Guardian - Reusable Envelope Response Formatter

/**
 * Formats all API responses into a unified envelope.
 * @param {string} message - User-friendly message
 * @param {any} data - Content payload
 * @param {boolean} success - Operation status
 * @returns {{ success: boolean, message: string, data: any, timestamp: string }}
 */
export const formatResponse = (message, data = null, success = true) => {
  return {
    success,
    message,
    data,
    timestamp: new Date().toISOString()
  };
};

export default formatResponse;
