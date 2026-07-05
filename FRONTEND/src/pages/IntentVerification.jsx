import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { AILoader } from '../components/AILoader';
import { Timeline } from '../components/Timeline';
import { Shield } from 'lucide-react';

export const IntentVerification = () => {
  const navigate = useNavigate();
  const { currentTransfer, runAiVerification, setAiVerifiedState } = useApp();
  const [progress, setProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  // We define the scanning steps
  const steps = [
    { title: 'Device Telemetry Audit', description: 'Screen sharing tools, overlay checkers, root status evaluation.', status: activeStep > 0 ? 'SUCCESS' : activeStep === 0 ? 'PENDING' : 'PENDING' },
    { title: 'Geographic Lock Matcher', description: 'Comparing your current location (New Delhi, DL) with active cells.', status: activeStep > 1 ? 'SUCCESS' : activeStep === 1 ? 'PENDING' : 'PENDING' },
    { title: 'Intent & Behavioral Analytics', description: 'Analyzing keystroke speed, pressure, and form entry delays.', status: activeStep > 2 ? 'SUCCESS' : activeStep === 2 ? 'PENDING' : 'PENDING' },
    { title: 'National Scam Registry Sweep', description: 'Comparing destination UPI ID with NCIIPC/SBI fraud databases.', status: activeStep > 3 ? 'SUCCESS' : activeStep === 3 ? 'PENDING' : 'PENDING' }
  ];

  useEffect(() => {
    if (!currentTransfer) {
      navigate('/dashboard');
      return;
    }

    // Animate progress bar & checklist steps
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 2.5;
        
        // Match active checklist index with percentage
        if (next >= 100) {
          clearInterval(interval);
          completeVerification();
          return 100;
        }
        
        if (next >= 75) setActiveStep(3);
        else if (next >= 50) setActiveStep(2);
        else if (next >= 25) setActiveStep(1);
        
        return next;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [currentTransfer]);

  const completeVerification = async () => {
    // Run real/mock analysis via AI Service
    const res = await runAiVerification();
    
    // Diverge routes depending on risk profile
    setTimeout(() => {
      switch (res.status) {
        case 'SAFE':
          navigate('/explain-ai');
          break;
        case 'WRONG_BENEFICIARY':
          navigate('/wrong-beneficiary');
          break;
        case 'AMOUNT_ANOMALY':
          navigate('/amount-verification');
          break;
        case 'SCAM_DETECTED':
          navigate('/scam-alert');
          break;
        case 'HIGH_RISK':
          // Escrow bank lock
          navigate('/emergency-lock');
          break;
        default:
          navigate('/explain-ai');
      }
    }, 600);
  };

  if (!currentTransfer) return null;

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-white min-h-screen font-sans">
      {/* Header */}
      <div className="text-center mt-6">
        <div className="inline-flex p-3 rounded-full bg-sbi-light text-sbi-primary border border-sbi-primary/10 mb-3 animate-pulse">
          <Shield className="w-6 h-6" />
        </div>
        <h2 className="text-base font-extrabold text-sbi-dark tracking-tight uppercase">AI Guardian Intent Scan</h2>
        <p className="text-xs text-slate-400 mt-1">Verifying UPI payment session safety</p>
      </div>

      {/* Pulsing Scanner Visual */}
      <div className="my-6">
        <AILoader />
      </div>

      {/* Progress metrics */}
      <div className="space-y-4">
        {/* Progress horizontal indicator */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
            <span>Overall Analysis</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-sbi-primary to-sbi-secondary rounded-full"
              style={{ width: `${progress}%` }}
              transition={{ ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Timeline audit log */}
        <div className="p-4 bg-bg border border-slate-100 rounded-2xl max-h-48 overflow-y-auto">
          <Timeline steps={steps} />
        </div>
      </div>
    </div>
  );
};
export default IntentVerification;
