import React from 'react';
import { motion } from 'framer-motion';

/**
 * Animated Risk Indicator gauge
 * @param {{ score: number, size?: number }} props
 */
export const RiskGauge = ({ score = 12, size = 160 }) => {
  const radius = 50;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  // Determine colors based on risk severity
  const getRiskColor = (val) => {
    if (val < 30) return { stroke: '#16A34A', bg: 'rgba(22, 163, 74, 0.1)', text: 'text-success', label: 'Low Risk' };
    if (val < 75) return { stroke: '#F59E0B', bg: 'rgba(245, 158, 11, 0.1)', text: 'text-warning', label: 'Medium Anomaly' };
    return { stroke: '#DC2626', bg: 'rgba(220, 38, 38, 0.1)', text: 'text-danger', label: 'High Threat' };
  };

  const colorConfig = getRiskColor(score);

  return (
    <div className="flex flex-col items-center justify-center font-sans">
      <div className="relative" style={{ width: size, height: size }}>
        {/* SVG Gauge */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
          {/* Base track */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="transparent"
            stroke="rgba(0, 91, 172, 0.05)"
            strokeWidth={strokeWidth}
          />
          {/* Risk Level fill */}
          <motion.circle
            cx="60"
            cy="60"
            r={radius}
            fill="transparent"
            stroke={colorConfig.stroke}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>

        {/* Central Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <motion.span 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
            className={`text-4xl font-extrabold font-sans leading-none ${colorConfig.text}`}
          >
            {score}
          </motion.span>
          <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-1">Risk Score</span>
        </div>
      </div>

      {/* Risk Badge */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-3 px-3 py-1 rounded-full text-xs font-semibold tracking-wide shadow-sm"
        style={{ backgroundColor: colorConfig.bg, color: colorConfig.stroke }}
      >
        {colorConfig.label}
      </motion.div>
    </div>
  );
};
export default RiskGauge;
