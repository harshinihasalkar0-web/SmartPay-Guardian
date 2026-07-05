import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Cpu } from 'lucide-react';

/**
 * Holographic AI Intent scanner loaders
 */
export const AILoader = () => {
  return (
    <div className="flex flex-col items-center justify-center p-6 select-none">
      <div className="relative w-48 h-48 flex items-center justify-center">
        {/* Pulsing Concentric Rings */}
        {[0, 1, 2].map((index) => (
          <motion.div
            key={index}
            className="absolute rounded-full border border-sbi-secondary/40 bg-sbi-secondary/5"
            style={{ width: '100%', height: '100%' }}
            initial={{ scale: 0.7, opacity: 0.8 }}
            animate={{ scale: 1.4, opacity: 0 }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: index * 0.8,
              ease: "easeOut"
            }}
          />
        ))}

        {/* Central Card Glowing Wrapper */}
        <div className="relative w-28 h-28 rounded-full bg-white shadow-premium flex items-center justify-center border border-white/60 glow-primary">
          {/* Animated Scanning Ring */}
          <motion.div
            className="absolute inset-1 rounded-full border-2 border-dashed border-sbi-secondary"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />

          {/* AI Core Icon */}
          <div className="flex flex-col items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="p-3 bg-sbi-light rounded-full text-sbi-primary"
            >
              <Cpu className="w-8 h-8" />
            </motion.div>
          </div>
        </div>

        {/* Scanning horizontal bar wrapper */}
        <div className="absolute inset-x-0 top-6 bottom-6 overflow-hidden pointer-events-none rounded-full">
          <div className="ai-scanline absolute w-full left-0" />
        </div>
      </div>

      <div className="mt-8 text-center">
        <motion.p 
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-sm font-semibold text-sbi-primary uppercase tracking-widest"
        >
          Analyzing Intent Telemetry...
        </motion.p>
        <p className="text-xs text-slate-400 mt-1.5">SmartPay AI Core is evaluating device, location, and behavior patterns</p>
      </div>
    </div>
  );
};
export default AILoader;
