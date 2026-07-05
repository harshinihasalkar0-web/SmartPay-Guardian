// SmartPay Guardian - AI Engine Unit Tests (Native Node Assertions)

import assert from 'assert';
import aiService from '../src/services/aiService.js';
import prisma from '../src/config/db.js';

console.log('--------------------------------------------------');
console.log('RUNNING AI SECURITY SERVICE UNIT TESTS...');
console.log('--------------------------------------------------');

// Mock Prisma database connections for offline unit tests
prisma.beneficiary.findMany = async () => {
  return [
    { id: 'b1', name: 'Rohan Verma', upiId: 'rohan.verma@okaxis', bankName: 'Axis Bank', lastPaymentAmount: 5000 }
  ];
};

const runTests = async () => {
  let passedCount = 0;
  let failedCount = 0;

  const test = (name, fn) => {
    try {
      fn();
      console.log(`[PASS] ${name}`);
      passedCount++;
    } catch (error) {
      console.error(`[FAIL] ${name}`);
      console.error(error);
      failedCount++;
    }
  };

  // Test 1: Levenshtein edit distance calculations
  test('Levenshtein Distance Calculation', () => {
    const d1 = aiService.levenshteinDistance('rohan.verma', 'rohan.verma'); // identical
    assert.strictEqual(d1, 0, 'Identical strings must return distance 0.');

    const d2 = aiService.levenshteinDistance('rohan.verma', 'rohan.vermaa'); // spelling insertion
    assert.strictEqual(d2, 1, 'Single character insertion must return distance 1.');

    const d3 = aiService.levenshteinDistance('rohan.verma', 'rohan.varma'); // spelling substitution
    assert.strictEqual(d3, 1, 'Single character substitution must return distance 1.');
  });

  // Test 2: Scam Database matches
  test('Scam UPI ID matching trigger', async () => {
    const report = await aiService.evaluateTransaction(
      'mock-user-id',
      'lottery.win99@okicici', // known scam target
      5000
    );

    assert.strictEqual(report.status, 'SCAM_DETECTED', 'Known scam UPI must trigger SCAM_DETECTED status.');
    assert.ok(report.riskScore >= 95, 'Scam risk score must be high (>=95).');
    assert.ok(report.reasons.length > 0, 'Report must provide telemetry reasoning details.');
  });

  // Test 3: Normal Safe Transfer patterns
  test('Safe payee matching validation', async () => {
    const report = await aiService.evaluateTransaction(
      'mock-user-id',
      'regular.contact@okaxis', // unknown regular
      1000
    );

    assert.strictEqual(report.status, 'SAFE', 'Regular transaction should return SAFE status.');
    assert.strictEqual(report.riskScore, 12, 'Safe risk score should default to low risk (12).');
  });

  console.log('--------------------------------------------------');
  console.log(`TEST COMPLETED. Passed: ${passedCount}, Failed: ${failedCount}`);
  console.log('--------------------------------------------------');

  if (failedCount > 0) {
    process.exit(1);
  }
};

runTests();
