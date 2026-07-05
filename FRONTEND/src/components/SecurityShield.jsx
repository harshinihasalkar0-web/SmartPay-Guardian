import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, ShieldCheck, Lock } from 'lucide-react';

/**
 * Animated Shield Lockout visualizer
 * @param {{ isLocked?: boolean }} props
 */
export const SecurityShield = ({ isLocked = true }) => {
  return (
    <div className="flex flex-col items-center justify-center p-6 select-none font-sans">
      <div className="relative w-44 h-44 flex items-center justify-center">
        {/* Pulsing Backing Ring */}
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            opacity: [0.15, 0.4, 0.15]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className={`absolute inset-0 rounded-full ${
            isLocked ? 'bg-danger/10 border border-danger/20' : 'bg-sbi-primary/10 border border-sbi-primary/20'
          }`}
        />

        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
          className={`absolute inset-6 rounded-full ${
            isLocked ? 'bg-danger/20' : 'bg-sbi-primary/20'
          }`}
        />

        {/* Central Shield Graphic Card */}
        <motion.div
          layout
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className={`w-28 h-28 rounded-3xl flex items-center justify-center border shadow-xl relative z-10 ${
            isLocked 
              ? 'bg-danger text-white border-danger-light glow-danger' 
              : 'bg-sbi-primary text-white border-sbi-secondary glow-primary'
          }`}
        >
          {isLocked ? (
            <div className="flex flex-col items-center justify-center text-center">
              <Lock className="w-12 h-12" />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center">
              <ShieldCheck className="w-12 h-12 animate-pulse-slow" />
            </div>
          )}
        </motion.div>
      </div>

      <div className="mt-8 text-center max-w-sm">
        <motion.h3 
          layout
          className={`text-xl font-bold uppercase tracking-wider ${
            isLocked ? 'text-danger' : 'text-sbi-primary'
          }`}
        >
          {isLocked ? 'GUARDIAN LOCKDOWN ACTIVE' : 'SECURE SHIELD ACTIVE'}
        </motion.h3>
        <p className="text-xs text-slate-500 mt-2 leading-relaxed">
          {isLocked 
            ? 'All active app sessions terminated. Account transaction channels frozen. Face ID validation required to resume.'
            : 'Intent Aware AI scan checking all transaction endpoints. Multi-channel protection enabled.'
          }
        </p>
      </div>
    </div>
  );
};
export default SecurityShield;
