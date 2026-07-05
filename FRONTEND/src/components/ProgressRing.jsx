import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable animated Progress Ring component
 * @param {{ progress: number, size?: number, strokeWidth?: number, label?: string }} props
 */
export const ProgressRing = ({ progress = 0, size = 120, strokeWidth = 6, label = '' }) => {
  const radius = size / 2 - strokeWidth;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center font-sans">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full transform -rotate-90" viewBox={`0 0 ${size} ${size}`}>
          {/* Base Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="rgba(14, 111, 255, 0.08)"
            strokeWidth={strokeWidth}
          />
          {/* Active Fill */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="url(#progressGrad)"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            strokeLinecap="round"
          />
          
          {/* Linear Gradient definition for premium stroke */}
          <defs>
            <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0E6FFF" />
              <stop offset="100%" stopColor="#005BAC" />
            </linearGradient>
          </defs>
        </svg>

        {/* Central percent label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-2xl font-extrabold text-sbi-dark tracking-tight">
            {Math.round(progress)}%
          </span>
          {label && (
            <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
              {label}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
export default ProgressRing;
