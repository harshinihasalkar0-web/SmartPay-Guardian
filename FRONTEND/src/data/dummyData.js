// SmartPay Guardian - High Fidelity Simulated Banking Data

export const CURRENT_USER = {
  name: "Aditya Sharma",
  accountNo: "SBI ...4892",
  phone: "+91 98765 43210",
  balance: 84520.50,
  upiId: "aditya.sharma@odsbi",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
  dailyLimit: 100000.00,
  spentToday: 4200.00,
};

export const RECENT_CONTACTS = [
  { id: 'c1', name: 'Rohan Verma', upiId: 'rohan.verma@okaxis', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120' },
  { id: 'c2', name: 'Priya Patel', upiId: 'priya.patel@okicici', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120' },
  { id: 'c3', name: 'Papa (Home)', upiId: 'vijay.sharma@okhdfc', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120' },
  { id: 'c4', name: 'Mummy', upiId: 'sharda.sharma@okaxis', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120' },
  { id: 'c5', name: 'Nikhil Mehta', upiId: 'nikhil.m@okbi', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120' },
];

export const SAVED_BENEFICIARIES = [
  {
    id: 'b1',
    name: 'Rohan Verma',
    upiId: 'rohan.verma@okaxis',
    accountNo: '30291827364',
    ifsc: 'UTIB0000293',
    bankName: 'Axis Bank',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120',
    riskProfile: {
      trustScore: 98,
      scamProbability: 1,
      totalPayments: 42,
      lastPaymentAmount: 2500,
      knownLocation: 'Mumbai, MH',
      knownDevice: 'iPhone 14 Pro',
    }
  },
  {
    id: 'b2',
    name: 'Priya Patel',
    upiId: 'priya.patel@okicici',
    accountNo: '90827364510',
    ifsc: 'ICIC0000104',
    bankName: 'ICICI Bank',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
    riskProfile: {
      trustScore: 95,
      scamProbability: 2,
      totalPayments: 18,
      lastPaymentAmount: 5000,
      knownLocation: 'Ahmedabad, GJ',
      knownDevice: 'OnePlus 11',
    }
  },
  {
    id: 'b3',
    name: 'Vijay Sharma (Papa)',
    upiId: 'vijay.sharma@okhdfc',
    accountNo: '10928374652',
    ifsc: 'HDFC0000053',
    bankName: 'HDFC Bank',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120',
    riskProfile: {
      trustScore: 100,
      scamProbability: 0,
      totalPayments: 154,
      lastPaymentAmount: 12000,
      knownLocation: 'New Delhi, DL',
      knownDevice: 'Samsung S23',
    }
  },
  {
    id: 'b4',
    name: 'Sharda Sharma (Mummy)',
    upiId: 'sharda.sharma@okaxis',
    accountNo: '20394857610',
    ifsc: 'UTIB0000005',
    bankName: 'Axis Bank',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120',
    riskProfile: {
      trustScore: 100,
      scamProbability: 0,
      totalPayments: 96,
      lastPaymentAmount: 4000,
      knownLocation: 'New Delhi, DL',
      knownDevice: 'iPhone 13',
    }
  },
  {
    id: 'b5',
    name: 'Ketan Shah (Electricity Board)',
    upiId: 'mgvcl.billing@oksbi',
    accountNo: '58473829102',
    ifsc: 'SBIN0000320',
    bankName: 'State Bank of India',
    avatar: '',
    riskProfile: {
      trustScore: 99,
      scamProbability: 0,
      totalPayments: 24,
      lastPaymentAmount: 3200,
      knownLocation: 'Vadodara, GJ',
      knownDevice: 'SBI BillServer-01',
    }
  }
];

export const RECENT_TRANSACTIONS = [
  {
    id: 'tx1',
    title: 'Sent to Vijay Sharma',
    subtitle: 'Family support - Monthly allowance',
    amount: -12000,
    timestamp: 'Today, 10:24 AM',
    status: 'COMPLETED',
    type: 'UPI_PAYMENT',
    aiStatus: 'SAFE',
    aiRiskScore: 4,
  },
  {
    id: 'tx2',
    title: 'Refund Received - SBI Card',
    subtitle: 'Amazon Cashback Promotion',
    amount: 1500,
    timestamp: 'Yesterday, 04:12 PM',
    status: 'COMPLETED',
    type: 'REFUND',
    aiStatus: 'SAFE',
    aiRiskScore: 2,
  },
  {
    id: 'tx3',
    title: 'Sent to Priya Patel',
    subtitle: 'Dinner Split',
    amount: -1850,
    timestamp: 'Yesterday, 09:30 PM',
    status: 'COMPLETED',
    type: 'UPI_PAYMENT',
    aiStatus: 'SAFE',
    aiRiskScore: 8,
  },
  {
    id: 'tx4',
    title: 'Prevented Cyber Attack',
    subtitle: 'Ransomware Phishing Target Flagged',
    amount: -45000,
    timestamp: '03 July 2026',
    status: 'BLOCKED',
    type: 'FRAUD_SHIELD',
    aiStatus: 'BLOCKED',
    aiRiskScore: 94,
  },
  {
    id: 'tx5',
    title: 'Salary Credited',
    subtitle: 'TCS Technologies Pvt Ltd',
    amount: 98000,
    timestamp: '01 July 2026',
    status: 'COMPLETED',
    type: 'SALARY',
    aiStatus: 'SAFE',
    aiRiskScore: 3,
  }
];

export const FAMILY_CIRCLE_CONTACTS = [
  { id: 'f1', name: 'Vijay Sharma', role: 'Father / Primary Guardian', phone: '+91 94250 12345', status: 'ACTIVE', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120' },
  { id: 'f2', name: 'Sharda Sharma', role: 'Mother', phone: '+91 94250 67890', status: 'ACTIVE', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120' },
  { id: 'f3', name: 'Nikhil Mehta', role: 'Trusted Friend', phone: '+91 81090 98765', status: 'PENDING', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120' },
];

export const SCAM_DATABASE = [
  {
    upiId: 'lottery.win99@okicici',
    name: 'SBI Reward Prize Pool',
    reasons: ['Reported by 1,248 users', 'Freshly registered UPI ID (2 days old)', 'Geographic location mismatched with bank registry', 'Aggressive remote sharing desktop activity detected'],
    riskScore: 96,
    trustScore: 8,
  },
  {
    upiId: 'sbi.verification.care@okaxis',
    name: 'SBI KYC Helpdesk Office',
    reasons: ['Phishing domain name match', 'Reported by 3,420 users for PAN Card scams', 'Device identified as temporary burner phone', 'Requesting high-value emergency transfer'],
    riskScore: 98,
    trustScore: 4,
  },
  {
    upiId: 'electricity.bill.pay@okaxis',
    name: 'SmartPower Grid billing',
    reasons: ['Spoofed name matching corporate utility brand', 'UPI ID registered to individual, not merchant', 'Device blacklist flags in National Cyber Crime Portal (NCIIPC)'],
    riskScore: 92,
    trustScore: 12,
  }
];

export const INCIDENT_TICKETS = [
  {
    caseId: 'SBI-REF-2026-98124',
    date: '05 July 2026',
    threatType: 'Impersonation Scam',
    targetRecipient: 'lottery.win99@okicici',
    targetName: 'SBI Reward Prize Pool',
    amount: 50000,
    status: 'IN_REVIEW',
    recoveryStage: 'FUNDS_FROZEN',
    prefilledData: {
      accountDebited: 'SBI ...4892',
      receiverBank: 'ICICI Bank',
      complaintType: 'UPI Fraudulent Transaction',
      supportingEvidence: 'AI telemetry logs show active remote access control (AnyDesk) and spoofed call audio matching known KYC scam scripts.'
    }
  }
];

export const BANK_OFFICER_CASES = [
  {
    caseId: 'SBI-ESCROW-8910',
    user: 'Aditya Sharma',
    accountNo: 'SBI ...4892',
    recipient: 'lottery.win99@okicici',
    recipientName: 'SBI Reward Prize Pool',
    amount: 45000,
    riskScore: 96,
    timeFlagged: '10 mins ago',
    evidence: [
      { category: 'Device', detail: 'AnyDesk/TeamViewer active screen sharing running during payment flow.' },
      { category: 'Communication', detail: 'Incoming VoIP call spoofed as "SBI Head Office" from +91 99999 99999.' },
      { category: 'Location', detail: 'Transaction requested from New Delhi; beneficiary device is active in Jamtara, Jharkhand.' }
    ],
    timeline: [
      { time: '11:42:01 AM', event: 'Payment requested to lottery.win99@okicici' },
      { time: '11:42:02 AM', event: 'AI Guardian blocked instant settlement - Risk score: 96/100' },
      { time: '11:42:05 AM', event: 'Interactive screen sharing utility flagged (AnyDesk)' },
      { time: '11:42:10 AM', event: 'Escrowed for Bank Officer approval - Notification sent to Aditya Sharma' }
    ]
  },
  {
    caseId: 'SBI-ESCROW-8911',
    user: 'Ramesh Chawla',
    accountNo: 'SBI ...2219',
    recipient: 'sbi.verification.care@okaxis',
    recipientName: 'SBI KYC Helpdesk Office',
    amount: 75000,
    riskScore: 98,
    timeFlagged: '30 mins ago',
    evidence: [
      { category: 'Beneficiary', detail: 'Recipient UPI ID matches known active KYC update phishing campaign.' },
      { category: 'Behavioral Anomaly', detail: 'Extremely fast form entries, suggesting pressure/instruction by voice call.' }
    ],
    timeline: [
      { time: '11:22:15 AM', event: 'Payment triggered under OTP-bypass mode' },
      { time: '11:22:17 AM', event: 'Scam flag active on target registry' },
      { time: '11:22:30 AM', event: 'Escrow initiated; 12-hour cooling-off protection active' }
    ]
  }
];
