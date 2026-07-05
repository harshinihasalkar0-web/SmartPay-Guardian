import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { 
  Bell, 
  User, 
  ArrowUpRight, 
  QrCode, 
  Receipt, 
  CreditCard, 
  Smartphone, 
  ShieldCheck, 
  TrendingUp, 
  ChevronRight,
  ShieldAlert,
  Search,
  Lock
} from 'lucide-react';

export const Dashboard = () => {
  const navigate = useNavigate();
  const { currentUser, transactions, triggerEmergencyLock, activeScenario } = useApp();

  if (!currentUser) return null;

  return (
    <div className="flex-1 flex flex-col font-sans pb-24">
      {/* Top Header */}
      <div className="p-5 flex items-center justify-between bg-white border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-sbi-light overflow-hidden border border-sbi-primary/10">
            <img 
              src={currentUser.avatar} 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Welcome back</p>
            <h3 className="text-sm font-bold text-sbi-dark">{currentUser.name}</h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Notification Bell */}
          <button 
            onClick={() => navigate('/family-circle')}
            className="p-2.5 rounded-full bg-slate-50 hover:bg-slate-100 text-sbi-dark relative transition-colors"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger animate-ping" />
          </button>
          
          {/* Emergency Panic button */}
          <button 
            onClick={triggerEmergencyLock}
            className="p-2.5 rounded-full bg-danger-light text-danger hover:bg-danger/25 transition-colors"
            title="SBI Emergency Panic Lock"
          >
            <Lock className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main container */}
      <div className="p-5 space-y-5 flex-1 overflow-y-auto">
        
        {/* Core Balance Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-gradient-to-br from-sbi-primary to-sbi-secondary text-white p-6 shadow-xl relative overflow-hidden"
        >
          {/* Dynamic pattern mesh */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />
          
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-semibold text-white/70 uppercase tracking-widest">Available Balance</p>
              <h2 className="text-3xl font-extrabold tracking-tight mt-1">
                ₹{currentUser.balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </h2>
            </div>
            <span className="text-[10px] font-bold bg-white/10 px-2.5 py-1 rounded-full border border-white/15 backdrop-blur-sm">
              {currentUser.accountNo}
            </span>
          </div>

          <div className="mt-8 flex justify-between items-center border-t border-white/10 pt-4 text-xs font-semibold">
            <div className="flex items-center gap-1.5 text-white/80">
              <TrendingUp className="w-4 h-4 text-success-light" />
              <span>Today limit: ₹{(currentUser.dailyLimit - currentUser.spentToday).toLocaleString('en-IN')} left</span>
            </div>
            <span className="text-white/60">aditya.sharma@odsbi</span>
          </div>
        </motion.div>

        {/* AI Protection Indicator Widget */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onClick={() => navigate('/explain-ai')}
          className="rounded-2xl border border-slate-100 bg-white p-4.5 shadow-premium hover:shadow-premium-hover cursor-pointer transition-all duration-300 flex items-center justify-between"
        >
          <div className="flex items-center gap-3.5">
            <div className={`p-3 rounded-xl ${
              activeScenario === 'SCAM_DETECTED' || activeScenario === 'HIGH_RISK'
                ? 'bg-danger-light text-danger glow-danger' 
                : 'bg-success-light text-success glow-success'
            }`}>
              {activeScenario === 'SCAM_DETECTED' || activeScenario === 'HIGH_RISK' ? (
                <ShieldAlert className="w-6 h-6 animate-pulse" />
              ) : (
                <ShieldCheck className="w-6 h-6" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-sbi-dark uppercase tracking-wider">AI Pay Guardian</span>
                <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-full ${
                  activeScenario === 'SCAM_DETECTED' || activeScenario === 'HIGH_RISK'
                    ? 'bg-danger-light text-danger'
                    : 'bg-success-light text-success'
                }`}>
                  {activeScenario === 'SCAM_DETECTED' || activeScenario === 'HIGH_RISK' ? 'THREAT REPORT' : 'ACTIVE'}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                {activeScenario === 'SCAM_DETECTED' || activeScenario === 'HIGH_RISK'
                  ? 'High risk activity detected. Escrows active.'
                  : 'Intent protection engine is scanning background layers.'
                }
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300" />
        </motion.div>

        {/* Action Shortcuts Grid */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Send Money', icon: ArrowUpRight, action: () => navigate('/send') },
            { label: 'Scan & Pay', icon: QrCode, action: () => navigate('/send') },
            { label: 'Pay Bills', icon: Receipt, action: () => navigate('/recovery') },
            { label: 'SBI Cards', icon: CreditCard, action: () => navigate('/recovery') },
          ].map((act, idx) => (
            <button
              key={idx}
              onClick={act.action}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 group-hover:border-sbi-secondary shadow-premium group-hover:shadow-md flex items-center justify-center text-sbi-primary transition-all duration-200">
                <act.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>
              <span className="text-[10px] font-bold text-slate-500 text-center tracking-wide">{act.label}</span>
            </button>
          ))}
        </div>

        {/* Recent Transactions Feed */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-sbi-dark uppercase tracking-wider">Recent Protected Payments</h3>
            <button 
              onClick={() => navigate('/recovery')}
              className="text-[10px] font-extrabold text-sbi-secondary uppercase tracking-wider flex items-center gap-0.5 hover:underline"
            >
              Audit Log
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5">
            {transactions.slice(0, 4).map((tx) => (
              <div 
                key={tx.id}
                className="p-3.5 rounded-2xl border border-slate-100 bg-white shadow-premium flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${
                    tx.status === 'BLOCKED' 
                      ? 'bg-danger-light text-danger' 
                      : tx.amount > 0 ? 'bg-success-light text-success' : 'bg-sbi-light text-sbi-primary'
                  }`}>
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-sbi-dark">{tx.title}</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5 font-medium">{tx.timestamp} • {tx.subtitle}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className={`text-xs font-extrabold ${
                    tx.status === 'BLOCKED'
                      ? 'line-through text-slate-400'
                      : tx.amount > 0 ? 'text-success' : 'text-sbi-dark'
                  }`}>
                    {tx.amount > 0 ? '+' : ''}₹{Math.abs(tx.amount).toLocaleString('en-IN')}
                  </span>
                  
                  {/* AI Status Badge */}
                  <div className="mt-1">
                    <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded-full ${
                      tx.status === 'BLOCKED'
                        ? 'bg-danger-light text-danger'
                        : 'bg-success-light text-success'
                    }`}>
                      {tx.status === 'BLOCKED' ? 'SCAM BLOCKED' : 'AI VERIFIED'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Reusable Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 backdrop-blur-md border-t border-slate-100 grid grid-cols-4 py-3 z-30 shadow-lg">
        {[
          { label: 'Home', icon: Smartphone, active: true, action: () => navigate('/dashboard') },
          { label: 'Guard Circle', icon: ShieldCheck, active: false, action: () => navigate('/family-circle') },
          { label: 'Recovery', icon: Receipt, active: false, action: () => navigate('/recovery') },
          { label: 'Officer Panel', icon: User, active: false, action: () => navigate('/officer-dashboard') },
        ].map((tab, idx) => (
          <button
            key={idx}
            onClick={tab.action}
            className={`flex flex-col items-center gap-1 cursor-pointer ${
              tab.active ? 'text-sbi-primary' : 'text-slate-400 hover:text-sbi-primary'
            }`}
          >
            <tab.icon className="w-5 h-5" />
            <span className="text-[9px] font-bold uppercase tracking-wider">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
export default Dashboard;
