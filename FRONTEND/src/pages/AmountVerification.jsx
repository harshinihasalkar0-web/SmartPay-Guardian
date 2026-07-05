import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { HelpCircle, AlertTriangle, ArrowRight, Check, X, ShieldAlert } from 'lucide-react';

export const AmountVerification = () => {
  const navigate = useNavigate();
  const { currentTransfer, setCurrentTransfer } = useApp();

  if (!currentTransfer) return null;

  // Let's assume the recommended correction is 10 times less (e.g. ₹5,000 instead of ₹50,000)
  const suggestedAmount = currentTransfer.amount / 10;

  const handleCorrectAmount = () => {
    setCurrentTransfer({
      ...currentTransfer,
      amount: suggestedAmount,
      status: 'SAFE',
      reasons: [
        'Payment size corrected by user to fit historical bounds (₹5,000).',
        'Amount verified within trust parameters.'
      ]
    });
    // Redirect to explainable AI showing low risk
    navigate('/explain-ai');
  };

  const handleProceedAnyway = () => {
    // Force bypass and proceed
    navigate('/explain-ai');
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-white min-h-screen font-sans">
      {/* Header Warning */}
      <div className="text-center mt-6">
        <div className="inline-flex p-3 rounded-full bg-warning-light text-warning border border-warning/10 mb-3 animate-pulse">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h2 className="text-base font-extrabold text-sbi-dark tracking-tight uppercase">Smart Amount Warning</h2>
        <p className="text-xs text-slate-400 mt-1">AI detected abnormal payment volume</p>
      </div>

      {/* Comparison block */}
      <div className="space-y-5 my-auto">
        <div className="p-4 bg-warning-light/30 border border-warning/10 rounded-2xl flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-warning shrink-0" />
          <p className="text-xs text-warning-dark font-medium leading-relaxed">
            The entered amount of ₹{currentTransfer.amount.toLocaleString()} is significantly larger than your typical transfer size to this contact.
          </p>
        </div>

        {/* Dynamic comparative layouts */}
        <div className="grid grid-cols-2 gap-4">
          {/* Entered Amount */}
          <div className="p-4 rounded-2xl border border-danger/20 bg-danger-light/5 text-center">
            <span className="text-[9px] font-bold text-danger bg-danger-light px-2 py-0.5 rounded-full border border-danger/10">
              Entered
            </span>
            <h3 className="text-2xl font-extrabold text-sbi-dark mt-3">₹{currentTransfer.amount.toLocaleString()}</h3>
            <p className="text-[10px] text-slate-400 mt-1.5 font-bold uppercase tracking-wider">Unintended zero anomaly?</p>
          </div>

          {/* Recommended Corrected Amount */}
          <div className="p-4 rounded-2xl border border-success/20 bg-success-light/5 text-center glow-success">
            <span className="text-[9px] font-bold text-success bg-success-light px-2 py-0.5 rounded-full border border-success/10">
              Suggested
            </span>
            <h3 className="text-2xl font-extrabold text-success mt-3">₹{suggestedAmount.toLocaleString()}</h3>
            <p className="text-[10px] text-slate-400 mt-1.5 font-bold uppercase tracking-wider">Historical average</p>
          </div>
        </div>

        {/* Audit Details */}
        <div className="p-4 rounded-2xl border border-slate-100 bg-slate-50 space-y-3">
          <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Payment Velocity Evidence</h4>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs text-slate-500 font-medium">
              <span>Historical Payment Average:</span>
              <span className="font-bold text-sbi-dark">₹5,000</span>
            </div>
            <div className="flex justify-between items-center text-xs text-slate-500 font-medium border-t border-slate-200/60 pt-2">
              <span>Last Successful Payment:</span>
              <span className="font-bold text-sbi-dark">₹4,000</span>
            </div>
            <div className="flex justify-between items-center text-xs text-slate-500 font-medium border-t border-slate-200/60 pt-2">
              <span>Keypad typing velocity:</span>
              <span className="font-bold text-danger">Anomalously High (4.1s)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="space-y-3">
        <button
          onClick={handleCorrectAmount}
          className="w-full py-4 bg-sbi-primary hover:bg-sbi-primary/95 text-white rounded-2xl text-sm font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-sbi-primary/10 transition-all"
        >
          <Check className="w-4 h-4 stroke-[3]" />
          Correct to ₹{suggestedAmount.toLocaleString()}
        </button>
        <button
          onClick={handleProceedAnyway}
          className="w-full py-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 rounded-2xl text-xs font-bold flex items-center justify-center gap-1 transition-all"
        >
          <X className="w-3.5 h-3.5" />
          Keep ₹{currentTransfer.amount.toLocaleString()} & Proceed
        </button>
      </div>
    </div>
  );
};
export default AmountVerification;
