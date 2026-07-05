import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useApp } from './context/AppContext';
import { DemoController } from './components/DemoController';

// Import all screens
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SendMoney from './pages/SendMoney';
import IntentVerification from './pages/IntentVerification';
import WrongBeneficiary from './pages/WrongBeneficiary';
import AmountVerification from './pages/AmountVerification';
import ExplainableAI from './pages/ExplainableAI';
import ScamDetection from './pages/ScamDetection';
import CoolingOff from './pages/CoolingOff';
import FamilySafety from './pages/FamilySafety';
import EmergencyProtection from './pages/EmergencyProtection';
import RecoveryAssistant from './pages/RecoveryAssistant';
import OfficerDashboard from './pages/OfficerDashboard';
import SuccessScreen from './pages/SuccessScreen';

export const App = () => {
  const { currentUser, locked } = useApp();
  const location = useLocation();

  const isOfficerDashboard = location.pathname === '/officer-dashboard';

  // Toggle this when presenting
  const PRESENTATION_MODE = true;

  const phoneFrameClass = PRESENTATION_MODE
    ? 'w-full min-h-screen bg-white overflow-y-auto flex flex-col relative'
    : 'w-full max-w-md h-screen md:max-h-[90vh] bg-white md:rounded-[40px] md:shadow-2xl md:border md:border-slate-200 overflow-y-auto overflow-x-hidden flex flex-col relative';

  // Emergency Lock Screen
  if (locked && !isOfficerDashboard) {
    return (
      <div className="min-h-screen bg-bg-mesh flex items-center justify-center p-0 md:p-6">
        <div className={phoneFrameClass}>
          <EmergencyProtection />
        </div>

        <DemoController />
      </div>
    );
  }

  // Bank Officer Dashboard
  if (isOfficerDashboard) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col">
        <OfficerDashboard />
        <DemoController />
      </div>
    );
  }

  // Normal App
  return (
    <div
      className={`min-h-screen ${
        PRESENTATION_MODE
          ? 'bg-white'
          : 'bg-bg bg-mesh flex items-center justify-center p-0 md:p-6'
      }`}
    >
      <div className={phoneFrameClass}>
        <Routes>
          {/* Login */}
          <Route
            path="/login"
            element={
              currentUser ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Login />
              )
            }
          />

          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={
              currentUser ? (
                <Dashboard />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Send Money */}
          <Route
            path="/send"
            element={
              currentUser ? (
                <SendMoney />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Intent Verification */}
          <Route
            path="/verify"
            element={
              currentUser ? (
                <IntentVerification />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Wrong Beneficiary */}
          <Route
            path="/wrong-beneficiary"
            element={
              currentUser ? (
                <WrongBeneficiary />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Amount Verification */}
          <Route
            path="/amount-verification"
            element={
              currentUser ? (
                <AmountVerification />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Explainable AI */}
          <Route
            path="/explain-ai"
            element={
              currentUser ? (
                <ExplainableAI />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Scam Detection */}
          <Route
            path="/scam-alert"
            element={
              currentUser ? (
                <ScamDetection />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Cooling Off */}
          <Route
            path="/cooling-off"
            element={
              currentUser ? (
                <CoolingOff />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Family Safety */}
          <Route
            path="/family-circle"
            element={
              currentUser ? (
                <FamilySafety />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Emergency Protection */}
          <Route
            path="/emergency-lock"
            element={
              currentUser ? (
                <EmergencyProtection />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Recovery */}
          <Route
            path="/recovery"
            element={
              currentUser ? (
                <RecoveryAssistant />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Success */}
          <Route
            path="/success"
            element={
              currentUser ? (
                <SuccessScreen />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* Officer Dashboard */}
          <Route path="/officer-dashboard" element={<OfficerDashboard />} />

          {/* Default */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* 404 */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>

      <DemoController />
    </div>
  );
};

export default App;
