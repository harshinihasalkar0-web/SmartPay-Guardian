import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { RiskGauge } from '../components/RiskGauge';
import { ShieldCheck, HelpCircle, ArrowRight, X, ShieldAlert } from 'lucide-react';

export const ExplainableAI = () => {
  const navigate = useNavigate();
  const { currentTransfer, confirmPayment, activeScenario } = useApp();
  const [isConfirming, setIsConfirming] = useState(false);

  if (!currentTransfer) return null;

  const handleConfirm = async () => {
    setIsConfirming(true);
    const res = await confirmPayment();
    setIsConfirming(false);
    if (res.success) {
      navigate('/success');
    }
  };

  // Determine threat style
  const isHighRisk = currentTransfer.riskScore >= 70;

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-white min-h-screen font-sans">
      {/* Header */}
      <div className="text-center mt-6">
        <div className="inline-flex p-3 rounded-full bg-sbi-light text-sbi-primary border border-sbi-primary/10 mb-3">
          <ShieldCheck className="w-6 h-6 animate-pulse" />
        </div>
        <h2 className="text-base font-extrabold text-sbi-dark tracking-tight uppercase">AI Risk Report</h2>
        <p className="text-xs text-slate-400 mt-1">SmartPay Intent trust evaluation summary</p>
      </div>

      {/* Risk Gauge Visualizer */}
      <div className="my-6 flex justify-center">
        <RiskGauge score={currentTransfer.riskScore || 12} />
      </div>

      {/* Explanations audit breakdown */}
      <div className="space-y-4 flex-1 flex flex-col justify-between">
        
        <div className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Telemetry Audit Reasons</h3>
            <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded ${
              isHighRisk ? 'bg-danger-light text-danger' : 'bg-success-light text-success'
            }`}>
              {isHighRisk ? 'Escrow Escaped' : 'Secure Session'}
            </span>
          </div>

          <div className="space-y-2">
            {currentTransfer.reasons?.map((reason, idx) => (
              <div 
                key={idx}
                className="p-3.5 rounded-2xl border border-slate-100 bg-slate-50 flex items-start gap-3"
              >
                <div className={`p-1.5 rounded-lg mt-0.5 ${
                  isHighRisk ? 'bg-danger-light text-danger' : 'bg-success-light text-success'
                }`}>
                  {isHighRisk ? (
                    <ShieldAlert className="w-3.5 h-3.5" />
                  ) : (
                    <ShieldCheck className="w-3.5 h-3.5" />
                  )}
                </div>
                <div>
                  <p className="text-xs text-sbi-dark font-medium leading-relaxed">{reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Panel */}
        <div className="space-y-3 pt-6">
          <button
            onClick={handleConfirm}
            disabled={isConfirming}
            className={`w-full py-4 rounded-2xl text-sm font-bold flex items-center justify-center gap-1.5 shadow-lg transition-all ${
              isHighRisk 
                ? 'bg-danger hover:bg-danger/95 text-white shadow-danger/10'
                : 'bg-sbi-primary hover:bg-sbi-primary/95 text-white shadow-sbi-primary/10'
            }`}
          >
            {isConfirming ? 'Processing Transfer...' : 'Confirm & Send Money'}
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => navigate('/dashboard')}
            disabled={isConfirming}
            className="w-full py-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 rounded-2xl text-xs font-bold flex items-center justify-center gap-1 transition-all"
          >
            <X className="w-3.5 h-3.5" />
            Cancel Payment
          </button>
        </div>

      </div>
    </div>
  );
};
export default ExplainableAI;
