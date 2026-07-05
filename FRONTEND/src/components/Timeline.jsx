import React from 'react';
import { motion } from 'framer-motion';
import { Check, AlertTriangle, Loader2 } from 'lucide-react';

/**
 * Reusable vertical timeline for verification audits and events.
 * @param {{ steps: Array<{ title: string, description?: string, status: 'SUCCESS' | 'WARNING' | 'ERROR' | 'PENDING', time?: string }> }} props
 */
export const Timeline = ({ steps = [] }) => {
  return (
    <div className="flow-root font-sans">
      <ul className="-mb-8">
        {steps.map((step, idx) => (
          <li key={idx}>
            <div className="relative pb-8">
              {/* Vertical connector line */}
              {idx !== steps.length - 1 && (
                <span 
                  className="absolute top-5 left-4 -ml-px h-full w-0.5 bg-slate-200" 
                  aria-hidden="true" 
                />
              )}
              
              <div className="relative flex space-x-4">
                {/* Status Indicator Icon */}
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: idx * 0.15 }}
                >
                  <span className={`h-8 w-8 rounded-full flex items-center justify-center ring-4 ring-white ${
                    step.status === 'SUCCESS' ? 'bg-success-light text-success' :
                    step.status === 'WARNING' ? 'bg-warning-light text-warning' :
                    step.status === 'ERROR' ? 'bg-danger-light text-danger' :
                    'bg-sbi-light text-sbi-primary'
                  }`}>
                    {step.status === 'SUCCESS' && <Check className="w-4 h-4 stroke-[3]" />}
                    {step.status === 'WARNING' && <AlertTriangle className="w-4 h-4 stroke-[2]" />}
                    {step.status === 'ERROR' && <AlertTriangle className="w-4 h-4 stroke-[2]" />}
                    {step.status === 'PENDING' && <Loader2 className="w-4 h-4 animate-spin text-sbi-primary" />}
                  </span>
                </motion.div>

                {/* Content block */}
                <div className="flex-1 min-w-0 pt-1 flex justify-between items-start space-x-4">
                  <div>
                    <h4 className="text-xs font-bold text-sbi-dark tracking-wide">{step.title}</h4>
                    {step.description && (
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">{step.description}</p>
                    )}
                  </div>
                  {step.time && (
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap bg-slate-100 px-1.5 py-0.5 rounded">
                      {step.time}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Timeline;
