import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { PhoneCall, ShieldAlert, X, ShieldCheck, ChevronRight } from 'lucide-react';

export const CoolingOff = () => {
  const navigate = useNavigate();
  const { currentTransfer, confirmPayment, blockScamPayment } = useApp();
  const [secondsLeft, setSecondsLeft] = useState(30);

  useEffect(() => {
    if (!currentTransfer) {
      navigate('/dashboard');
      return;
    }

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentTransfer]);

  const handleCancel = async () => {
    // Blocks scam payment, records incident, alerts family circle
    await blockScamPayment();
    navigate('/recovery');
  };

  const handleContinue = async () => {
    if (secondsLeft > 0) return;
    const res = await confirmPayment();
    if (res.success) {
      navigate('/success');
    }
  };

  if (!currentTransfer) return null;

  const radius = 60;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (secondsLeft / 30) * circumference;

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-white min-h-screen font-sans">
      {/* Header Warning */}
      <div className="text-center mt-6">
        <div className="inline-flex p-3 rounded-full bg-sbi-light text-sbi-primary border border-sbi-primary/10 mb-3 animate-pulse">
          <ShieldAlert className="w-6 h-6 animate-pulse" />
        </div>
        <h2 className="text-base font-extrabold text-sbi-dark tracking-tight uppercase">Cooling-Off Active</h2>
        <p className="text-xs text-slate-400 mt-1">Mandatory intent safety net active</p>
      </div>

      {/* Countdown Ring */}
      <div className="my-auto flex flex-col items-center">
        <div className="relative w-40 h-40">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 140 140">
            {/* Track */}
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="transparent"
              stroke="#F1F5F9"
              strokeWidth={strokeWidth}
            />
            {/* Active countdown fill */}
            <motion.circle
              cx="70"
              cy="70"
              r={radius}
              fill="transparent"
              stroke={secondsLeft > 0 ? '#F59E0B' : '#16A34A'}
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              animate={{ strokeDashoffset }}
              transition={{ ease: "linear" }}
              strokeLinecap="round"
            />
          </svg>

          {/* Core Numbers */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-4xl font-extrabold text-sbi-dark leading-none">{secondsLeft}</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Seconds</span>
          </div>
        </div>

        <div className="mt-6 text-center max-w-xs">
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            This payment is on hold. Fraud scams frequently involve high-pressure calls demanding immediate transfers. Taking a short pause helps verify intent.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        {/* Cancel Button */}
        <button
          onClick={handleCancel}
          className="w-full py-4 bg-success hover:bg-success/95 text-white rounded-2xl text-sm font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-success/10 transition-all animate-pulse"
        >
          <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
          Block Transaction (Secure Account)
        </button>

        {/* Support Call */}
        <a
          href="tel:18001234"
          className="w-full py-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-sbi-primary rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
        >
          <PhoneCall className="w-4 h-4 text-sbi-secondary" />
          Call SBI Anti-Fraud Helpline (1930)
        </a>

        {/* Continue Payment */}
        <button
          onClick={handleContinue}
          disabled={secondsLeft > 0}
          className={`w-full py-3.5 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all border ${
            secondsLeft > 0
              ? 'bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed'
              : 'bg-white border-sbi-secondary text-sbi-secondary hover:bg-sbi-light'
          }`}
        >
          Proceed with Transfer
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
export default CoolingOff;
