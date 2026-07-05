// SmartPay Guardian - SMS and notification services

import prisma from '../config/db.js';

export class NotificationService {
  async getUserNotifications(userId) {
    return prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });
  }

  async markAsRead(userId, notificationId) {
    return prisma.notification.updateMany({
      where: { id: notificationId, userId },
      data: { read: true }
    });
  }

  /**
   * Dispatches instant encrypted SMS logs to user's Family Safety Circle.
   */
  async dispatchFamilyCircleAlert(userId, targetName, amount, threatType) {
    // 1. Fetch active family contacts
    const guardians = await prisma.familyCircle.findMany({
      where: { userId, status: 'ACTIVE' }
    });

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { name: true }
    });

    if (guardians.length === 0) return { success: false, message: 'No active guardians registered.' };

    const activeNames = guardians.map(g => g.name);
    const smsMessage = `URGENT SBI ALERT: SmartPay Guardian intercepted a suspected scam transfer of ₹${amount.toLocaleString()} by ${user.name} to "${targetName}" (${threatType}). SBI account locked.`;

    // 2. Create security notifications in DB for the user
    await prisma.notification.create({
      data: {
        userId,
        title: 'Emergency SMS Dispatched',
        message: `Security alerts sent to guardians: ${activeNames.join(', ')}.`,
        type: 'SECURITY'
      }
    });

    // Mock SMS service execution
    console.log(`[SMS Gateway] Sending warning alerts to: ${guardians.map(g => g.phone).join(', ')}`);
    console.log(`[SMS Payload]: "${smsMessage}"`);

    return {
      success: true,
      recipients: activeNames,
      message: smsMessage
    };
  }
}

export default new NotificationService();
