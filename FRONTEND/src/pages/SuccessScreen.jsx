import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Check, ArrowRight, FileText } from 'lucide-react';

export const SuccessScreen = () => {
  const navigate = useNavigate();
  const { transactions } = useApp();

  // Retrieve the latest transaction completed or blocked to display as receipt
  const latestTx = transactions[0] || {
    title: 'Sent to Rohan Verma',
    subtitle: 'Family Split',
    amount: -2500,
    timestamp: 'Just Now',
    id: 'TXN-982103'
  };

  return (
    <div className="flex-1 flex flex-col justify-between p-6 bg-white min-h-screen font-sans">
      
      {/* Top Banner Shield */}
      <div className="text-center mt-12">
        <motion.div 
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: [0.6, 1.1, 1], opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-20 h-20 rounded-full bg-success text-white mx-auto flex items-center justify-center shadow-lg glow-success mb-6"
        >
          <ShieldCheck className="w-11 h-11" />
        </motion.div>
        <h2 className="text-2xl font-extrabold text-sbi-dark tracking-tight">Payment Protected</h2>
        <p className="text-xs text-success font-bold uppercase tracking-wider mt-1">SmartPay Intent verified</p>
      </div>

      {/* Checklist of protected items */}
      <div className="space-y-4 my-6">
        <div className="p-4 bg-success-light/30 border border-success/15 rounded-2xl space-y-3">
          {[
            { label: 'Payment Intent Verified', desc: 'Secure device and location credentials checked.' },
            { label: 'Scam Activity Prevented', desc: 'Registry comparisons confirmed 0 fraud matches.' },
            { label: 'Recovery Coverage Enabled', desc: 'SBI Cyber fraud escrow backstop active.' }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 + idx * 0.15 }}
              className="flex items-start gap-3"
            >
              <div className="p-1 rounded bg-success text-white mt-0.5">
                <Check className="w-3 h-3 stroke-[3]" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-sbi-dark">{item.label}</h4>
                <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Transaction Receipt Card */}
        <div className="p-5 rounded-3xl border border-slate-100 bg-slate-50 space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-slate-200/60">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Transaction Receipt</span>
            <span className="text-[9px] font-mono font-bold text-slate-400">ID: {latestTx.id}</span>
          </div>

          <div className="space-y-3 text-xs font-semibold text-slate-500">
            <div className="flex justify-between items-center">
              <span>Transfer Detail:</span>
              <span className="text-sbi-dark font-bold">{latestTx.title.replace('Sent to ', '')}</span>
            </div>
            
            <div className="flex justify-between items-center border-t border-slate-200/40 pt-3">
              <span>Payment Type:</span>
              <span className="text-sbi-dark font-bold">UPI Instant Settlement</span>
            </div>
            
            <div className="flex justify-between items-center border-t border-slate-200/40 pt-3">
              <span>Amount Transferred:</span>
              <span className="text-lg font-extrabold text-sbi-primary">
                ₹{Math.abs(latestTx.amount).toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="space-y-3">
        <button
          onClick={() => navigate('/dashboard')}
          className="w-full py-4 bg-sbi-primary hover:bg-sbi-primary/95 text-white rounded-2xl text-sm font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-sbi-primary/10 transition-all"
        >
          Return to Home Screen
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
export default SuccessScreen;
