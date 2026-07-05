// SmartPay Guardian - Global App Context & Session Coordinator

import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';
import { paymentService } from '../services/paymentService';
import { aiService } from '../services/aiService';
import { recoveryService } from '../services/recoveryService';
import { notificationService } from '../services/notificationService';
import { CURRENT_USER, FAMILY_CIRCLE_CONTACTS, BANK_OFFICER_CASES } from '../data/dummyData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Session States
  const [currentUser, setCurrentUser] = useState(null); // Null until logged in
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [locked, setLocked] = useState(false); // Emergency Lock State
  const [transactions, setTransactions] = useState([]);
  
  // Transfer Flow states
  const [currentTransfer, setCurrentTransfer] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [aiVerifiedState, setAiVerifiedState] = useState(null);
  
  // Cooling off countdown
  const [coolingOffActive, setCoolingOffActive] = useState(false);
  const [coolingSeconds, setCoolingSeconds] = useState(0);

  // Safety Circle State
  const [familyContacts, setFamilyContacts] = useState(FAMILY_CIRCLE_CONTACTS);
  const [alertLogs, setAlertLogs] = useState([]);

  // Recovery & Incidents
  const [incidents, setIncidents] = useState([]);

  // Bank Officer Dashboard Cases
  const [officerCases, setOfficerCases] = useState(BANK_OFFICER_CASES);

  // Demo Overrides (Ctrl+Shift+D panel)
  const [activeScenario, setActiveScenario] = useState('SAFE'); // Default scenario setting
  const [demoPanelOpen, setDemoPanelOpen] = useState(false);

  // Initial load
  useEffect(() => {
    const loadInitialData = async () => {
      const txs = await paymentService.getTransactions();
      setTransactions(txs);
      
      const logs = await notificationService.getAlertLogs();
      setAlertLogs(logs);

      const incs = await recoveryService.getIncidents();
      setIncidents(incs);
    };
    loadInitialData();
  }, []);

  // Keyboard shortcut listener for Developer Mode (Ctrl + Shift + D)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toUpperCase() === 'D') {
        e.preventDefault();
        setDemoPanelOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Authentication Handlers
  const loginWithPin = async (pin) => {
    setIsAuthenticating(true);
    const res = await authService.verifyPin(pin);
    setIsAuthenticating(false);
    if (res.success) {
      setCurrentUser(res.user);
      return { success: true };
    }
    return { success: false, error: res.error };
  };

  const loginWithBiometrics = async (type) => {
    setIsAuthenticating(true);
    const res = await authService.verifyBiometrics(type);
    setIsAuthenticating(false);
    if (res.success) {
      setCurrentUser(res.user);
      return { success: true };
    }
    return { success: false };
  };

  const logout = () => {
    setCurrentUser(null);
    setLocked(false);
    setCurrentTransfer(null);
    setCoolingOffActive(false);
  };

  // Payment Verification & Processing Flow
  const initiateTransfer = (upiId, name, amount, note = '') => {
    setCurrentTransfer({
      upiId,
      name: name || upiId.split('@')[0],
      amount: Number(amount),
      note
    });
  };

  const runAiVerification = async () => {
    if (!currentTransfer) return;
    setIsVerifying(true);
    
    // Call decoupled AI microservice
    const aiResult = await aiService.analyzeTransaction(
      currentTransfer.upiId,
      currentTransfer.amount,
      activeScenario
    );
    
    setIsVerifying(false);
    
    const verifiedDetails = {
      ...currentTransfer,
      riskScore: aiResult.riskScore,
      scamProbability: aiResult.scamProbability,
      trustScore: aiResult.trustScore,
      status: aiResult.status,
      reasons: aiResult.reasons,
      recommendedRecipient: aiResult.recommendedRecipient
    };
    
    setCurrentTransfer(verifiedDetails);
    setAiVerifiedState(aiResult.status);
    return verifiedDetails;
  };

  // Execute payment once fully approved/overridden
  const confirmPayment = async () => {
    if (!currentTransfer) return { success: false };
    
    const res = await paymentService.executePayment(currentTransfer);
    if (res.success) {
      // Deduct balance
      setCurrentUser(prev => ({
        ...prev,
        balance: prev.balance - currentTransfer.amount
      }));
      // Refresh transactions
      const txs = await paymentService.getTransactions();
      setTransactions(txs);
      
      // Clear transfer active memory
      const completedTx = res.newTransaction;
      setCurrentTransfer(null);
      setAiVerifiedState(null);
      return { success: true, transaction: completedTx };
    }
    return { success: false };
  };

  // Safe payment route block / Fraud Prevention Shield
  const blockScamPayment = async () => {
    if (!currentTransfer) return;
    const res = await paymentService.blockTransaction(currentTransfer);
    if (res.success) {
      // Refresh transactions
      const txs = await paymentService.getTransactions();
      setTransactions(txs);
      
      // Dispatch Family Alerts
      await notificationService.dispatchFamilyAlert(
        currentTransfer.name,
        currentTransfer.amount,
        'Suspected Cyber Fraud / Account Pressuring'
      );
      const logs = await notificationService.getAlertLogs();
      setAlertLogs(logs);

      // Pre-fill a recovery incident
      const prefill = await recoveryService.generatePrefilledForm(currentTransfer);
      await recoveryService.submitComplaint(prefill);
      const incs = await recoveryService.getIncidents();
      setIncidents(incs);
      
      setCurrentTransfer(null);
      setAiVerifiedState(null);
    }
  };

  // Emergency Protective Lock
  const triggerEmergencyLock = () => {
    setLocked(true);
    // Dispatches alerts to circle
    notificationService.dispatchFamilyAlert('Emergency Guard System', 0, 'Critical User Lockdown Activated');
    notificationService.getAlertLogs().then(logs => setAlertLogs(logs));
  };

  const releaseEmergencyLock = async () => {
    setIsAuthenticating(true);
    const res = await authService.verifyBiometrics('FACE_ID');
    setIsAuthenticating(false);
    if (res.success) {
      setLocked(false);
      return true;
    }
    return false;
  };

  // Family Safety Circle
  const addFamilyMember = (name, phone, role) => {
    const newContact = {
      id: 'f-' + Math.random().toString(36).substr(2, 9),
      name,
      phone,
      role,
      status: 'ACTIVE',
      avatar: ''
    };
    setFamilyContacts(prev => [...prev, newContact]);
  };

  // Incident & Recovery Assistant
  const submitIncidentReport = async (complaintForm) => {
    const res = await recoveryService.submitComplaint(complaintForm);
    if (res.success) {
      const incs = await recoveryService.getIncidents();
      setIncidents(incs);
      return { success: true, caseId: res.caseId };
    }
    return { success: false };
  };

  // Bank Officer Escalations
  const updateOfficerCase = (caseId, statusAction) => {
    setOfficerCases(prev => prev.map(c => {
      if (c.caseId === caseId) {
        return { ...c, approvedByOfficer: statusAction === 'APPROVE', isResolved: true };
      }
      return c;
    }));
  };

  // Hackathon Controller Settings
  const setDemoScenario = (scenarioName) => {
    setActiveScenario(scenarioName);
    
    // Auto populate draft fields to match demo expectations
    if (scenarioName === 'SAFE') {
      setCurrentTransfer({
        upiId: 'rohan.verma@okaxis',
        name: 'Rohan Verma',
        amount: 2500,
        note: 'Dinner split'
      });
    } else if (scenarioName === 'WRONG_BENEFICIARY') {
      setCurrentTransfer({
        upiId: 'rohan.vermaa@okaxis',
        name: 'Rohan Varma',
        amount: 2500,
        note: 'Direct Transfer'
      });
    } else if (scenarioName === 'AMOUNT_ANOMALY') {
      setCurrentTransfer({
        upiId: 'priya.patel@okicici',
        name: 'Priya Patel',
        amount: 50000,
        note: 'Savings Deposit'
      });
    } else if (scenarioName === 'SCAM_DETECTED') {
      setCurrentTransfer({
        upiId: 'lottery.win99@okicici',
        name: 'SBI Reward Prize Pool',
        amount: 45000,
        note: 'Processing Fees'
      });
    } else if (scenarioName === 'HIGH_RISK') {
      setCurrentTransfer({
        upiId: 'sbi.verification.care@okaxis',
        name: 'SBI KYC Helpdesk Office',
        amount: 75000,
        note: 'Emergency Verification'
      });
    }
  };

  const resetDemo = () => {
    setCurrentUser(null);
    setLocked(false);
    setCurrentTransfer(null);
    setAiVerifiedState(null);
    setTransactions([]);
    setCoolingOffActive(false);
    setCoolingSeconds(0);
    setFamilyContacts(FAMILY_CIRCLE_CONTACTS);
    setOfficerCases(BANK_OFFICER_CASES);
    setActiveScenario('SAFE');
    
    // Reload database
    paymentService.getTransactions().then(txs => setTransactions(txs));
    notificationService.getAlertLogs().then(logs => setAlertLogs(logs));
    recoveryService.getIncidents().then(incs => setIncidents(incs));
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      isAuthenticating,
      locked,
      transactions,
      currentTransfer,
      isVerifying,
      aiVerifiedState,
      coolingOffActive,
      coolingSeconds,
      familyContacts,
      alertLogs,
      incidents,
      officerCases,
      activeScenario,
      demoPanelOpen,
      
      setCurrentUser,
      setLocked,
      setDemoPanelOpen,
      setCoolingOffActive,
      setCoolingSeconds,
      setCurrentTransfer,
      setAiVerifiedState,
      
      loginWithPin,
      loginWithBiometrics,
      logout,
      initiateTransfer,
      runAiVerification,
      confirmPayment,
      blockScamPayment,
      triggerEmergencyLock,
      releaseEmergencyLock,
      addFamilyMember,
      submitIncidentReport,
      updateOfficerCase,
      setDemoScenario,
      resetDemo
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used inside an AppProvider');
  }
  return context;
};
