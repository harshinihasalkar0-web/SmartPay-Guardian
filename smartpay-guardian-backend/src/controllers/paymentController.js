// SmartPay Guardian - Payment processing controller

import paymentService from '../services/paymentService.js';
import { formatResponse } from '../utils/responseFormatter.js';

export class PaymentController {
  /**
   * Binds payment parameters and runs the AI telemetry analysis suite.
   */
  async initiate(req, res, next) {
    try {
      const result = await paymentService.initiateTransfer(req.user.id, req.body);
      res.status(200).json(
        formatResponse('AI Intent analysis complete.', result)
      );
    } catch (error) {
      next(error);
    }
  }

  /**
   * Settles a safe or corrected transaction.
   */
  async confirm(req, res, next) {
    try {
      const { transactionDetails, aiReport } = req.body;
      const result = await paymentService.completeSafeTransfer(req.user.id, transactionDetails, aiReport);
      
      res.status(201).json(
        formatResponse('Payment completed successfully.', result)
      );
    } catch (error) {
      next(error);
    }
  }

  /**
   * Triggers explicit fraud blocking (saves block log, alerts guardians).
   */
  async block(req, res, next) {
    try {
      const { transactionDetails, aiReport } = req.body;
      const result = await paymentService.blockFraudTransfer(req.user.id, transactionDetails, aiReport);

      res.status(201).json(
        formatResponse('Payment blocked. Account security shield activated.', result)
      );
    } catch (error) {
      next(error);
    }
  }

  /**
   * Routes payment to escrow hold review queues.
   */
  async escrow(req, res, next) {
    try {
      const { transactionDetails, aiReport } = req.body;
      const result = await paymentService.escrowTransfer(req.user.id, transactionDetails, aiReport);

      res.status(201).json(
        formatResponse('Payment held in escrow pending officer review.', result)
      );
    } catch (error) {
      next(error);
    }
  }
}

export default new PaymentController();
