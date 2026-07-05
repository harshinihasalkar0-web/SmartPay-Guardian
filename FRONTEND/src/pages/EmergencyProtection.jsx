import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { SecurityShield } from '../components/SecurityShield';
import { ScanFace, PhoneCall, ShieldAlert } from 'lucide-react';

export const EmergencyProtection = () => {
  const navigate = useNavigate();
  const { locked, releaseEmergencyLock, isAuthenticating } = useApp();
  const [biometricScanning, setBiometricScanning] = useState(false);
  const [error, setError] = useState('');

  const handleUnlock = async () => {
    setBiometricScanning(true);
    setError('');
    
    // Calls simulated Face ID authorization
    const success = await releaseEmergencyLock();
    
    setBiometricScanning(false);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Biometric registration mismatch. Please verify details.');
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-white min-h-screen relative font-sans">
      
      {/* Top Banner Alert */}
      <div className="p-3 bg-danger-light border border-danger/10 text-danger text-xs font-bold text-center rounded-xl flex items-center justify-center gap-2 mt-6">
        <ShieldAlert className="w-4.5 h-4.5 shrink-0" />
        <span>SBI Emergency System Overrides Enabled</span>
      </div>

      {/* Pulsing Lock Shield Animation */}
      <div className="my-auto">
        <SecurityShield isLocked={true} />
      </div>

      {/* Error indicator */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-4 text-xs font-bold text-danger text-center bg-danger-light py-2 rounded-lg border border-danger/10"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Buttons */}
      <div className="space-y-3">
        <button
          onClick={handleUnlock}
          disabled={isAuthenticating}
          className="w-full py-4 bg-sbi-primary hover:bg-sbi-primary/95 text-white rounded-2xl text-sm font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-sbi-primary/10 transition-all"
        >
          <ScanFace className="w-5 h-5" />
          Verify Face ID to Unlock Account
        </button>

        <a
          href="tel:1930"
          className="w-full py-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
        >
          <PhoneCall className="w-4 h-4 text-slate-400" />
          Contact SBI Cyber Cell helpline
        </a>
      </div>

      {/* FaceID Scanning overlay simulation */}
      <AnimatePresence>
        {biometricScanning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-950/95 z-30 flex flex-col items-center justify-center text-white"
          >
            <div className="relative w-36 h-36 flex items-center justify-center border border-white/10 rounded-full bg-white/5 shadow-2xl">
              <motion.div
                animate={{ scale: [0.95, 1.05, 0.95] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-sbi-secondary animate-faceid-grid"
              >
                <ScanFace className="w-16 h-16" />
              </motion.div>
            </div>
            <h3 className="mt-8 text-base font-extrabold uppercase tracking-widest text-sbi-secondary">
              Authorizing face profile...
            </h3>
            <p className="text-xs text-slate-400 mt-2">Hold device still and look into the camera</p>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
export default EmergencyProtection;
