import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { AlertTriangle, ArrowRightLeft, Check, X, ShieldAlert, ChevronRight } from 'lucide-react';

export const WrongBeneficiary = () => {
  const navigate = useNavigate();
  const { currentTransfer, setCurrentTransfer, setAiVerifiedState } = useApp();

  if (!currentTransfer) return null;

  const handleCorrectRecipient = () => {
    const recommended = currentTransfer.recommendedRecipient;
    if (recommended) {
      // Correct details to the trusted contact
      setCurrentTransfer({
        ...currentTransfer,
        upiId: recommended.upiId,
        name: recommended.name,
        avatar: recommended.avatar,
        status: 'SAFE',
        reasons: [
          'Recipient corrected by user based on AI spelling matching.',
          'Recipient matches known payment history.'
        ]
      });
      // Redirect to explainable AI check showing low risk
      navigate('/explain-ai');
    }
  };

  const handleProceedAnyway = () => {
    // Force bypass wrong recipient check (leads to explainable AI risk warning or scam warning)
    navigate('/explain-ai');
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-white min-h-screen font-sans">
      {/* Header Warning */}
      <div className="text-center mt-6">
        <div className="inline-flex p-3 rounded-full bg-warning-light text-warning border border-warning/10 mb-3 animate-pulse">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h2 className="text-base font-extrabold text-sbi-dark tracking-tight uppercase">Beneficiary Anomaly</h2>
        <p className="text-xs text-slate-400 mt-1">AI detected potential spelling/recipient deviation</p>
      </div>

      {/* Main comparative cards */}
      <div className="space-y-4 my-auto">
        <div className="p-4 bg-warning-light/30 border border-warning/10 rounded-2xl flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-warning shrink-0" />
          <p className="text-xs text-warning-dark font-medium leading-relaxed">
            The UPI ID you entered resembles your saved contact, but has never been paid before.
          </p>
        </div>

        {/* Side-by-side comparison */}
        <div className="space-y-3">
          {/* Selected Recipient (Entered) */}
          <div className="p-4 rounded-2xl border border-danger/20 bg-danger-light/5 relative overflow-hidden">
            <span className="absolute top-3 right-3 text-[9px] font-extrabold text-danger bg-danger-light px-2 py-0.5 rounded-full border border-danger/10">
              Entered
            </span>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">You entered</p>
            <div className="mt-2.5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-danger/15 text-danger font-bold text-sm flex items-center justify-center">
                {currentTransfer.name.charAt(0)}
              </div>
              <div>
                <h4 className="text-xs font-bold text-sbi-dark">{currentTransfer.name}</h4>
                <p className="text-[10px] text-slate-400 font-mono mt-0.5">{currentTransfer.upiId}</p>
              </div>
            </div>
          </div>

          {/* Swap Indicator */}
          <div className="flex justify-center">
            <div className="w-8 h-8 rounded-full bg-sbi-light text-sbi-primary border border-sbi-primary/10 flex items-center justify-center shadow-sm">
              <ArrowRightLeft className="w-4 h-4 rotate-90" />
            </div>
          </div>

          {/* Recommended Recipient */}
          {currentTransfer.recommendedRecipient && (
            <div className="p-4 rounded-2xl border border-success/20 bg-success-light/5 relative overflow-hidden glow-success">
              <span className="absolute top-3 right-3 text-[9px] font-extrabold text-success bg-success-light px-2 py-0.5 rounded-full border border-success/10">
                Recommended Match • 94% Confidence
              </span>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Did you mean?</p>
              <div className="mt-2.5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-success/10 bg-success-light text-success font-bold text-sm flex items-center justify-center">
                  {currentTransfer.recommendedRecipient.avatar ? (
                    <img 
                      src={currentTransfer.recommendedRecipient.avatar} 
                      alt="Recommended Avatar" 
                      className="w-full h-full object-cover" 
                    />
                  ) : (
                    currentTransfer.recommendedRecipient.name.charAt(0)
                  )}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-sbi-dark">{currentTransfer.recommendedRecipient.name}</h4>
                  <p className="text-[10px] text-success font-mono mt-0.5">{currentTransfer.recommendedRecipient.upiId}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Audit Details */}
        <div className="p-4 rounded-2xl border border-slate-100 bg-slate-50 space-y-2">
          <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Mismatch Evidence</h4>
          <ul className="space-y-1.5">
            {currentTransfer.reasons?.map((reason, idx) => (
              <li key={idx} className="text-xs text-slate-500 flex items-start gap-1.5">
                <span className="text-danger mt-1">•</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Buttons */}
      <div className="space-y-3">
        <button
          onClick={handleCorrectRecipient}
          className="w-full py-4 bg-sbi-primary hover:bg-sbi-primary/95 text-white rounded-2xl text-sm font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-sbi-primary/10 transition-all"
        >
          <Check className="w-4 h-4 stroke-[3]" />
          Correct Recipient & Proceed
        </button>
        <button
          onClick={handleProceedAnyway}
          className="w-full py-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 rounded-2xl text-xs font-bold flex items-center justify-center gap-1 transition-all"
        >
          <X className="w-3.5 h-3.5" />
          Proceed Anyway
        </button>
      </div>
    </div>
  );
};
export default WrongBeneficiary;
