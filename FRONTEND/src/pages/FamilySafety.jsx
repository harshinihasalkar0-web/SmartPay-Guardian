import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { ArrowLeft, UserPlus, ShieldCheck, MailOpen, AlertCircle, Phone, ArrowUpRight, Send } from 'lucide-react';

export const FamilySafety = () => {
  const navigate = useNavigate();
  const { familyContacts, addFamilyMember, alertLogs, triggerEmergencyLock } = useApp();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('Secondary Guardian');
  const [isAdding, setIsAdding] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone) return;
    addFamilyMember(name, phone, role);
    setName('');
    setPhone('');
    setIsAdding(false);
    setSuccessMsg('Trusted contact added successfully.');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="flex-1 flex flex-col bg-white min-h-screen font-sans pb-24">
      {/* Header */}
      <div className="p-5 border-b border-slate-100 flex items-center gap-4 bg-white sticky top-0 z-20">
        <button 
          onClick={() => navigate('/dashboard')}
          className="p-1 rounded-full hover:bg-slate-50 text-sbi-dark transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-sm font-extrabold text-sbi-dark uppercase tracking-wider">Family Safety Circle</h2>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Secure Multi-Channel Alerts</p>
        </div>
      </div>

      <div className="p-5 space-y-6 flex-1 overflow-y-auto">
        
        {/* Banner */}
        <div className="p-4 rounded-2xl bg-sbi-light/50 border border-sbi-primary/10 flex gap-3">
          <ShieldCheck className="w-5 h-5 text-sbi-primary shrink-0 mt-0.5" />
          <p className="text-xs text-sbi-dark font-medium leading-relaxed">
            SmartPay Guardian dispatches instant encrypted SMS and App Alerts to your trusted circle when high-risk anomalies are intercepted.
          </p>
        </div>

        {/* Action button to lock down */}
        <div className="p-4 rounded-2xl bg-danger-light/10 border border-danger/10 flex justify-between items-center">
          <div>
            <h4 className="text-xs font-bold text-danger">Threat Emergency Lock</h4>
            <p className="text-[10px] text-slate-500 mt-0.5">Freeze all payment nodes immediately</p>
          </div>
          <button 
            onClick={triggerEmergencyLock}
            className="px-3.5 py-2 bg-danger text-white rounded-xl text-[10px] font-bold uppercase tracking-wider hover:bg-danger/95 transition-all shadow-md shadow-danger/10"
          >
            Lock Account Now
          </button>
        </div>

        {/* Success Alert */}
        <AnimatePresence>
          {successMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-3 bg-success-light text-success text-xs font-bold rounded-xl flex items-center gap-2 border border-success/15"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{successMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Contact List */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Guardians</h3>
            <button 
              onClick={() => setIsAdding(!isAdding)}
              className="text-[10px] font-extrabold text-sbi-secondary uppercase tracking-widest flex items-center gap-1 hover:underline"
            >
              <UserPlus className="w-4.5 h-4.5" />
              Add Contact
            </button>
          </div>

          {/* Add form */}
          {isAdding && (
            <form onSubmit={handleSubmit} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-3">
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-medium focus:outline-none focus:border-sbi-primary"
                required
              />
              <input
                type="tel"
                placeholder="Phone Number (+91)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-medium focus:outline-none focus:border-sbi-primary"
                required
              />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-medium focus:outline-none focus:border-sbi-primary"
              >
                <option value="Primary Guardian">Primary Guardian</option>
                <option value="Secondary Guardian">Secondary Guardian</option>
                <option value="Trusted Friend">Trusted Friend</option>
              </select>
              <div className="flex gap-2 justify-end">
                <button 
                  type="button" 
                  onClick={() => setIsAdding(false)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-500 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-sbi-primary text-white text-xs font-bold hover:bg-sbi-primary/95"
                >
                  Save Contact
                </button>
              </div>
            </form>
          )}

          {/* Guardians Grid */}
          <div className="space-y-2.5">
            {familyContacts.map((c) => (
              <div 
                key={c.id}
                className="p-3.5 rounded-2xl border border-slate-100 bg-white shadow-premium flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-100 bg-sbi-light text-sbi-primary font-bold text-sm flex items-center justify-center">
                    {c.avatar ? (
                      <img src={c.avatar} alt={c.name} className="w-full h-full object-cover" />
                    ) : (
                      c.name.charAt(0)
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-sbi-dark">{c.name}</h4>
                    <p className="text-[9px] text-slate-400 font-bold mt-0.5 uppercase tracking-wider">{c.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a href={`tel:${c.phone}`} className="p-2 bg-bg hover:bg-slate-100 rounded-lg text-slate-500">
                    <Phone className="w-4 h-4" />
                  </a>
                  <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
                    c.status === 'ACTIVE' ? 'bg-success-light text-success' : 'bg-warning-light text-warning'
                  }`}>
                    {c.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alert Logs Dispatched */}
        <div className="space-y-3">
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Dispatched SMS Alerts Log</h3>
          
          <div className="space-y-2.5">
            {alertLogs.map((log) => (
              <div 
                key={log.id}
                className="p-4 rounded-2xl border border-slate-100 bg-slate-50 relative overflow-hidden"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[8px] font-bold text-sbi-secondary uppercase tracking-widest bg-sbi-light px-2 py-0.5 rounded">
                    SMS ALERT DISPATCHED
                  </span>
                  <span className="text-[9px] font-medium text-slate-400">{log.timestamp}</span>
                </div>
                <p className="text-xs text-sbi-dark leading-relaxed font-mono">{log.message}</p>
                <div className="mt-2.5 pt-2 border-t border-slate-200/50 flex gap-2 text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                  <span>To:</span>
                  <span className="text-slate-500">{log.recipients.join(', ')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
export default FamilySafety;
