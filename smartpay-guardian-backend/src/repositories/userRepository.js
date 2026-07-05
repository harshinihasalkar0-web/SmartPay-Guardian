// SmartPay Guardian - User Data Operations Repository

import prisma from '../config/db.js';

export class UserRepository {
  async findById(id) {
    return prisma.user.findUnique({
      where: { id },
      include: {
        devices: true,
        familyMembers: true
      }
    });
  }

  async findByEmail(email) {
    return prisma.user.findUnique({
      where: { email }
    });
  }

  async findByPhone(phone) {
    return prisma.user.findUnique({
      where: { phone }
    });
  }

  async findByUpiId(upiId) {
    return prisma.user.findUnique({
      where: { upiId }
    });
  }

  async create(userData) {
    return prisma.user.create({
      data: userData
    });
  }

  async update(id, updateData) {
    return prisma.user.update({
      where: { id },
      data: updateData
    });
  }

  async adjustBalance(id, amount) {
    return prisma.user.update({
      where: { id },
      data: {
        balance: {
          increment: amount
        }
      }
    });
  }

  async setAccountLockStatus(id, isLocked) {
    return prisma.user.update({
      where: { id },
      data: { isLocked }
    });
  }
}

export default new UserRepository();
