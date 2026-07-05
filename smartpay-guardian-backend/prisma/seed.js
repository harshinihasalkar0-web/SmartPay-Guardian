// SmartPay Guardian - Database Seeder Script

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Database...');

  // Clear existing items in logical dependency order
  await prisma.officerReview.deleteMany();
  await prisma.dispute.deleteMany();
  await prisma.riskAssessment.deleteMany();
  await prisma.transaction.deleteMany();
  await prisma.beneficiary.deleteMany();
  await prisma.familyCircle.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.trustedDevice.deleteMany();
  await prisma.user.deleteMany();

  const hashedPwd = await bcrypt.hash('123456', 10);

  // 1. Create Users
  const aditya = await prisma.user.create({
    data: {
      name: 'Aditya Sharma',
      email: 'aditya.sharma@gmail.com',
      phone: '+919876543210',
      passwordHash: hashedPwd,
      role: 'CUSTOMER',
      balance: 84520.50,
      upiId: 'aditya.sharma@odsbi',
      dailyLimit: 100000.00,
      spentToday: 4200.00
    }
  });

  const officer = await prisma.user.create({
    data: {
      name: 'Rajesh Kumar',
      email: 'rajesh@sbi.co.in',
      phone: '+919988776655',
      passwordHash: hashedPwd,
      role: 'OFFICER',
      upiId: 'rajesh.kumar@odsbi',
      balance: 0.0
    }
  });

  console.log('Users seeded: Aditya (Customer), Rajesh (Officer).');

  // 2. Seeds Trusted Device
  await prisma.trustedDevice.create({
    data: {
      userId: aditya.id,
      deviceId: 'IPHONE15PRO_UUID_9981',
      deviceName: 'Aditya\'s iPhone 15 Pro',
      ipAddress: '192.168.1.100'
    }
  });

  // 3. Seeds Beneficiaries
  const rohan = await prisma.beneficiary.create({
    data: {
      userId: aditya.id,
      name: 'Rohan Verma',
      upiId: 'rohan.verma@okaxis',
      accountNo: '30291827364',
      ifsc: 'UTIB0000293',
      bankName: 'Axis Bank',
      trustScore: 98,
      scamProbability: 1,
      totalPayments: 42,
      lastPaymentAmount: 2500.00
    }
  });

  const priya = await prisma.beneficiary.create({
    data: {
      userId: aditya.id,
      name: 'Priya Patel',
      upiId: 'priya.patel@okicici',
      accountNo: '90827364510',
      ifsc: 'ICIC0000104',
      bankName: 'ICICI Bank',
      trustScore: 95,
      scamProbability: 2,
      totalPayments: 18,
      lastPaymentAmount: 5000.00
    }
  });

  const papa = await prisma.beneficiary.create({
    data: {
      userId: aditya.id,
      name: 'Vijay Sharma (Papa)',
      upiId: 'vijay.sharma@okhdfc',
      accountNo: '10928374652',
      ifsc: 'HDFC0000053',
      bankName: 'HDFC Bank',
      trustScore: 100,
      scamProbability: 0,
      totalPayments: 154,
      lastPaymentAmount: 12000.00
    }
  });

  console.log('Beneficiaries seeded.');

  // 4. Seeds Family Circle
  await prisma.familyCircle.createMany({
    data: [
      { userId: aditya.id, name: 'Vijay Sharma', phone: '+919425012345', role: 'Father / Primary Guardian', status: 'ACTIVE' },
      { userId: aditya.id, name: 'Sharda Sharma', phone: '+919425067890', role: 'Mother', status: 'ACTIVE' }
    ]
  });

  console.log('Family Circle contacts seeded.');

  // 5. Seeds Transactions & Risk Assessments
  // Tx 1: Safe Payment
  const tx1 = await prisma.transaction.create({
    data: {
      senderId: aditya.id,
      title: 'Sent to Vijay Sharma',
      subtitle: 'Monthly Allowance',
      amount: -12000,
      status: 'COMPLETED',
      type: 'UPI_PAYMENT',
      aiRiskScore: 4
    }
  });
  await prisma.riskAssessment.create({
    data: {
      transactionId: tx1.id,
      riskScore: 4,
      scamProbability: 0,
      trustScore: 100,
      status: 'SAFE',
      reasons: ['Trusted payee in database.', 'Verified secure location & device parameters match.']
    }
  });

  // Tx 2: Escrow hold payment to scammer
  const tx2 = await prisma.transaction.create({
    data: {
      senderId: aditya.id,
      title: 'Escrow Hold - SBI Reward Prize Pool',
      subtitle: 'Processing fees',
      amount: 45000,
      status: 'ESCROW_HOLD',
      type: 'UPI_PAYMENT',
      aiRiskScore: 96
    }
  });
  const risk2 = await prisma.riskAssessment.create({
    data: {
      transactionId: tx2.id,
      riskScore: 96,
      scamProbability: 96,
      trustScore: 18,
      status: 'SCAM_DETECTED',
      reasons: [
        'Recipient ID registered under reported lottery scam accounts.',
        'AnyDesk screen sharing utility running.',
        'Spoofed cell tower matched in Jharkhand.'
      ]
    }
  });

  console.log('Transactions & assessments seeded.');

  // 6. Seeds Escrow Dispute Case for Officer Review
  await prisma.dispute.create({
    data: {
      transactionId: tx2.id,
      reporterId: aditya.id,
      caseId: 'SBI-ESCROW-8910',
      incidentType: 'Impersonation Scam / Remote Access Fraud',
      debitAccount: 'SBI ...4892',
      receiverBank: 'ICICI Bank',
      receiverUpi: 'lottery.win99@okicici',
      receiverName: 'SBI Reward Prize Pool',
      amount: 45000,
      status: 'IN_REVIEW',
      recoveryStage: 'FUNDS_FROZEN',
      evidenceLogs: 'AI Core flagged active TeamViewer connection during entry. Call audio matches scam PAN-verification scripts.'
    }
  });

  console.log('Escrow disputes seeded.');
  console.log('Database Seeding Successful! 🌱');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
