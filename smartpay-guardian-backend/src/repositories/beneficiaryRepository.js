// SmartPay Guardian - Beneficiary Data Operations Repository

import prisma from '../config/db.js';

export class BeneficiaryRepository {
  async findById(id) {
    return prisma.beneficiary.findUnique({
      where: { id }
    });
  }

  async findByUserAndUpi(userId, upiId) {
    return prisma.beneficiary.findUnique({
      where: {
        userId_upiId: {
          userId,
          upiId: upiId.trim().toLowerCase()
        }
      }
    });
  }

  async findManyByUser(userId) {
    return prisma.beneficiary.findMany({
      where: {
        userId,
        isDeleted: false
      },
      orderBy: { name: 'asc' }
    });
  }

  async create(beneficiaryData) {
    return prisma.beneficiary.create({
      data: {
        ...beneficiaryData,
        upiId: beneficiaryData.upiId.trim().toLowerCase()
      }
    });
  }

  async update(id, updateData) {
    return prisma.beneficiary.update({
      where: { id },
      data: updateData
    });
  }

  async softDelete(id) {
    return prisma.beneficiary.update({
      where: { id },
      data: { isDeleted: true }
    });
  }
}

export default new BeneficiaryRepository();
