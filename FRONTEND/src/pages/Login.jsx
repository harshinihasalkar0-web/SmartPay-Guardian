import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Shield, Fingerprint, ScanFace, Lock, AlertCircle } from 'lucide-react';

export const Login = () => {
  const navigate = useNavigate();
  const { loginWithPin, loginWithBiometrics, isAuthenticating } = useApp();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [biometricType, setBiometricType] = useState(null); // 'FACE_ID' | 'FINGERPRINT' | null

  const handleKeyPress = (num) => {
    setError('');
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      if (newPin.length === 4) {
        submitPin(newPin);
      }
    }
  };

  const handleBackspace = () => {
    if (pin.length > 0) {
      setPin(pin.slice(0, -1));
    }
  };

  const submitPin = async (completedPin) => {
    const res = await loginWithPin(completedPin);
    if (res.success) {
      navigate('/dashboard');
    } else {
      setPin('');
      setError(res.error);
    }
  };

  const triggerBiometricScan = async (type) => {
    setBiometricType(type);
    setError('');
    const res = await loginWithBiometrics(type);
    setBiometricType(null);
    if (res.success) {
      navigate('/dashboard');
    } else {
      setError('Biometric authentication failed.');
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-white min-h-screen relative font-sans">
      {/* Brand Header */}
      <div className="flex flex-col items-center text-center mt-12">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="w-16 h-16 rounded-2xl bg-sbi-primary flex items-center justify-center text-white shadow-lg glow-primary mb-4"
        >
          <Shield className="w-9 h-9" />
        </motion.div>
        <h1 className="text-2xl font-extrabold text-sbi-dark tracking-tight">SmartPay Guardian</h1>
        <p className="text-xs text-sbi-secondary font-bold uppercase tracking-wider mt-1">AI Intent Payment Security</p>
      </div>

      {/* Keypad entry / welcome state */}
      <div className="my-auto flex flex-col items-center">
        {/* PIN Indicators */}
        <div className="flex flex-col items-center mb-8">
          <p className="text-sm font-semibold text-slate-500 mb-4">Enter SBI YONO Quick PIN</p>
          <div className="flex gap-4">
            {[0, 1, 2, 3].map((idx) => (
              <motion.div
                key={idx}
                animate={{
                  scale: pin.length > idx ? [1, 1.3, 1] : 1,
                  backgroundColor: pin.length > idx ? '#005BAC' : '#E2E8F0'
                }}
                className="w-4.5 h-4.5 rounded-full border border-slate-200"
              />
            ))}
          </div>
        </div>

        {/* Error Callout */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-4 flex items-center gap-2 text-danger text-xs font-bold bg-danger-light px-4 py-2.5 rounded-xl border border-danger/10"
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Numpad Grid */}
        <div className="w-64 grid grid-cols-3 gap-y-4 gap-x-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              onClick={() => handleKeyPress(num.toString())}
              disabled={isAuthenticating}
              className="keypad-btn w-16 h-16 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-lg font-bold text-sbi-dark transition-all"
            >
              {num}
            </button>
          ))}
          {/* Action Left */}
          <button
            onClick={() => triggerBiometricScan('FACE_ID')}
            disabled={isAuthenticating}
            className="w-16 h-16 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-sbi-primary transition-all"
          >
            <ScanFace className="w-6 h-6" />
          </button>
          {/* Zero key */}
          <button
            onClick={() => handleKeyPress('0')}
            disabled={isAuthenticating}
            className="keypad-btn w-16 h-16 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-lg font-bold text-sbi-dark transition-all"
          >
            0
          </button>
          {/* Backspace */}
          <button
            onClick={handleBackspace}
            disabled={isAuthenticating}
            className="w-16 h-16 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-sbi-dark transition-all"
          >
            <span className="text-sm font-semibold">Del</span>
          </button>
        </div>

        {/* Alternate Biometrics button */}
        <div className="mt-6 flex gap-4 text-xs font-bold text-sbi-primary">
          <button 
            onClick={() => triggerBiometricScan('FINGERPRINT')} 
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-sbi-light transition-all"
          >
            <Fingerprint className="w-4 h-4" />
            Fingerprint
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-sbi-light transition-all">
            <Lock className="w-4 h-4" />
            Forgot PIN
          </button>
        </div>
      </div>

      {/* Footer Branding info */}
      <div className="text-center pb-4">
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">State Bank of India • Secure Access</p>
      </div>

      {/* Biometric Scanning Simulation Overlays */}
      <AnimatePresence>
        {biometricType && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-sbi-dark/95 z-30 flex flex-col items-center justify-center text-white"
          >
            <div className="relative w-36 h-36 flex items-center justify-center border border-white/10 rounded-full bg-white/5 shadow-2xl">
              {biometricType === 'FACE_ID' ? (
                <div className="flex flex-col items-center justify-center">
                  <motion.div
                    animate={{ scale: [0.95, 1.05, 0.95] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-sbi-secondary animate-faceid-grid"
                  >
                    <ScanFace className="w-16 h-16" />
                  </motion.div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center">
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                    className="text-sbi-secondary"
                  >
                    <Fingerprint className="w-16 h-16" />
                  </motion.div>
                </div>
              )}
            </div>
            <h3 className="mt-8 text-base font-extrabold uppercase tracking-widest text-sbi-secondary">
              {biometricType === 'FACE_ID' ? 'Scanning Face ID...' : 'Verifying Fingerprint...'}
            </h3>
            <p className="text-xs text-slate-400 mt-2">Hold device still and look into the camera</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default Login;
