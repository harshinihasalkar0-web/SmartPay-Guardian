import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Settings, RefreshCw, X, Radio, Key, AlertOctagon } from 'lucide-react';

export const DemoController = () => {
  const { 
    activeScenario, 
    setDemoScenario, 
    resetDemo, 
    demoPanelOpen, 
    setDemoPanelOpen,
    currentUser
  } = useApp();

  const scenarios = [
    { id: 'SAFE', label: '1. Safe Transaction', desc: 'Trusted recipient, normal amount' },
    { id: 'WRONG_BENEFICIARY', label: '2. Wrong Beneficiary', desc: 'Suggest correction for Rohan Varma' },
    { id: 'AMOUNT_ANOMALY', label: '3. Amount Anomaly', desc: 'Warn on entering 50,000 vs 5,000' },
    { id: 'SCAM_DETECTED', label: '4. Scam Call Phishing', desc: 'High scam risk (96%) lottery trap' },
    { id: 'HIGH_RISK', label: '5. High Risk Escrow', desc: 'Malware active, routes to officer review' }
  ];

  return (
    <>
      {/* Floating Shortcut Trigger Button */}
      <motion.button
        onClick={() => setDemoPanelOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-sbi-dark text-white p-3.5 rounded-full shadow-2xl border border-white/10 flex items-center gap-2 hover:bg-sbi-primary transition-all duration-300 group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Settings className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300 text-sbi-secondary" />
        <span className="text-xs font-bold font-sans tracking-wide pr-1">Demo Console</span>
      </motion.button>

      {/* Side Slide Drawer Panel */}
      <AnimatePresence>
        {demoPanelOpen && (
          <>
            {/* Backdrop cover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setDemoPanelOpen(false)}
              className="fixed inset-0 bg-black/60 z-50 backdrop-blur-xs"
            />

            {/* Main console drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-slate-900 text-white z-50 shadow-2xl flex flex-col font-sans border-l border-white/5"
            >
              {/* Header */}
              <div className="p-5 border-b border-white/10 flex items-center justify-between bg-slate-950">
                <div>
                  <div className="flex items-center gap-2 text-sbi-secondary">
                    <Radio className="w-4 h-4 animate-pulse" />
                    <h2 className="text-sm font-extrabold tracking-wider uppercase">SBI Hackathon</h2>
                  </div>
                  <h3 className="text-xs font-medium text-slate-400">SmartPay Guardian Controller</h3>
                </div>
                <button 
                  onClick={() => setDemoPanelOpen(false)}
                  className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scenarios List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-widest pb-1 border-b border-white/5">
                  <span>Simulate AI Scenarios</span>
                  <Key className="w-3.5 h-3.5" />
                </div>

                <div className="space-y-2">
                  {scenarios.map((sc) => {
                    const isSelected = activeScenario === sc.id;
                    return (
                      <button
                        key={sc.id}
                        onClick={() => setDemoScenario(sc.id)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 flex flex-col gap-1 ${
                          isSelected
                            ? 'bg-sbi-secondary/15 border-sbi-secondary text-white shadow-lg shadow-sbi-secondary/10'
                            : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="text-xs font-bold">{sc.label}</span>
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-sbi-secondary animate-ping" />
                          )}
                        </div>
                        <span className="text-[10px] text-slate-400 font-medium">{sc.desc}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Keyboard Shortcut Note */}
                <div className="p-3 bg-white/5 rounded-xl border border-white/5 mt-6 flex items-start gap-3">
                  <AlertOctagon className="w-4 h-4 text-sbi-secondary mt-0.5 shrink-0" />
                  <p className="text-[10px] text-slate-400 leading-normal">
                    You can toggle this Demo Console anytime from any screen by pressing <kbd className="bg-slate-800 text-white px-1.5 py-0.5 rounded border border-white/10 font-mono font-bold text-[9px]">Ctrl + Shift + D</kbd> on your keyboard.
                  </p>
                </div>
              </div>

              {/* Console Action Bar */}
              <div className="p-5 border-t border-white/10 bg-slate-950 flex gap-3">
                <button
                  onClick={resetDemo}
                  className="flex-1 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 transition-all text-xs font-bold flex items-center justify-center gap-2 border border-white/10"
                >
                  <RefreshCw className="w-4 h-4 text-slate-300" />
                  Reset Session
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
export default DemoController;
