import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { RiskGauge } from '../components/RiskGauge';
import { Timeline } from '../components/Timeline';
import { 
  ShieldAlert, 
  UserCheck, 
  FileText, 
  Terminal, 
  Clock, 
  Check, 
  X, 
  Search,
  Building,
  Database,
  Layers,
  ArrowLeft
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const OfficerDashboard = () => {
  const navigate = useNavigate();
  const { officerCases, updateOfficerCase } = useApp();
  const [selectedCaseId, setSelectedCaseId] = useState(officerCases[0]?.caseId);

  const activeCase = officerCases.find(c => c.caseId === selectedCaseId);

  const handleCaseAction = (caseId, action) => {
    // updates the case in context
    updateOfficerCase(caseId, action);
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-slate-950 text-slate-100 font-sans">
      
      {/* Top Banner Navbar */}
      <div className="bg-slate-900 border-b border-white/5 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-sbi-primary rounded-lg text-white">
            <Building className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-extrabold tracking-wide uppercase">SBI YONO Guard</h1>
            <p className="text-[10px] text-sbi-secondary font-bold uppercase tracking-widest mt-0.5">Enterprise Fraud Auditing Desk</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/dashboard')}
            className="px-3.5 py-1.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl text-xs font-bold flex items-center gap-1.5 text-slate-300 hover:text-white transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Mobile App
          </button>
          
          <div className="flex items-center gap-2 border-l border-white/10 pl-4 text-xs font-bold text-slate-400">
            <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse" />
            <span>Node-01 Active</span>
          </div>
        </div>
      </div>

      {/* Main split dashboard view */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Case Selector Sidebar */}
        <div className="w-80 border-r border-white/5 bg-slate-900/50 flex flex-col">
          <div className="p-4 border-b border-white/5">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Escrow Hold Tickets</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {officerCases.map((c) => {
              const isSelected = c.caseId === selectedCaseId;
              return (
                <button
                  key={c.caseId}
                  onClick={() => setSelectedCaseId(c.caseId)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex flex-col gap-2 relative overflow-hidden ${
                    isSelected
                      ? 'bg-sbi-primary/10 border-sbi-primary text-white shadow-lg shadow-sbi-primary/5'
                      : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="text-[10px] font-bold font-mono text-sbi-secondary">{c.caseId}</span>
                    <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full ${
                      c.isResolved 
                        ? c.approvedByOfficer ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'
                        : 'bg-warning/20 text-warning animate-pulse'
                    }`}>
                      {c.isResolved ? (c.approvedByOfficer ? 'RELEASED' : 'BLOCKED') : 'PENDING'}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold">{c.user}</h4>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">Amount: ₹{c.amount.toLocaleString()}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Detail Sheet Content */}
        {activeCase ? (
          <div className="flex-1 flex overflow-hidden">
            {/* Middle Case Telemetry Info */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Profile details */}
              <div className="grid grid-cols-3 gap-6 bg-slate-900 border border-white/5 p-5 rounded-2xl">
                <div>
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Customer Name</span>
                  <span className="text-xs font-bold block mt-1">{activeCase.user}</span>
                  <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">{activeCase.accountNo}</span>
                </div>
                <div>
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Destination Address</span>
                  <span className="text-xs font-bold block mt-1">{activeCase.recipientName}</span>
                  <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">{activeCase.recipient}</span>
                </div>
                <div>
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Escrow hold time</span>
                  <span className="text-xs font-bold block mt-1">{activeCase.timeFlagged}</span>
                  <span className="text-[10px] text-warning font-bold mt-0.5 block">12hr cooling lock</span>
                </div>
              </div>

              {/* Grid: Evidence and Timeline side by side */}
              <div className="grid grid-cols-2 gap-6">
                {/* Evidence Column */}
                <div className="bg-slate-900 border border-white/5 p-5 rounded-2xl space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-white/5">
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldAlert className="w-4.5 h-4.5 text-danger" />
                      Cyber Threat Telemetry Evidence
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {activeCase.evidence.map((ev, idx) => (
                      <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1">
                        <span className="text-[9px] font-extrabold text-danger bg-danger/10 px-2 py-0.5 rounded border border-danger/10">
                          {ev.category}
                        </span>
                        <p className="text-xs text-slate-300 leading-relaxed font-medium pt-1.5">{ev.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Timeline Column */}
                <div className="bg-slate-900 border border-white/5 p-5 rounded-2xl space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-white/5">
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                      <Clock className="w-4.5 h-4.5 text-sbi-secondary" />
                      Interactive Session Timeline
                    </h3>
                  </div>

                  <div className="p-4 bg-slate-950 border border-white/5 rounded-xl max-h-80 overflow-y-auto">
                    <Timeline 
                      steps={activeCase.timeline.map(t => ({
                        title: t.event,
                        description: '',
                        status: 'SUCCESS',
                        time: t.time
                      }))} 
                    />
                  </div>
                </div>
              </div>

            </div>

            {/* Right Action Sidebar Panel */}
            <div className="w-80 border-l border-white/5 bg-slate-900/50 p-6 flex flex-col justify-between">
              
              {/* Risk Gauge Box */}
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-4">AI Risk Classification</h3>
                  <div className="flex justify-center bg-slate-950 border border-white/5 rounded-2xl py-4">
                    <RiskGauge score={activeCase.riskScore} size={140} />
                  </div>
                </div>

                {/* AI Recommendation Summary */}
                <div className="p-4.5 rounded-2xl bg-danger/10 border border-danger/25 space-y-2">
                  <div className="flex items-center gap-2 text-danger">
                    <ShieldAlert className="w-4.5 h-4.5" />
                    <span className="text-[10px] font-extrabold uppercase tracking-widest">SBI AI Recommendation</span>
                  </div>
                  <h4 className="text-xs font-extrabold text-white uppercase">REJECT & RECLAIM FUNDS</h4>
                  <p className="text-[10px] text-slate-400 leading-normal">
                    Telemetric matching matches active KYC scam campaigns. Reject payment settlement immediately and freeze beneficiary account node.
                  </p>
                </div>
              </div>

              {/* Action buttons or resolved labels */}
              <div className="pt-6">
                {activeCase.isResolved ? (
                  <div className={`p-4 rounded-xl border text-center font-bold text-xs space-y-1.5 ${
                    activeCase.approvedByOfficer 
                      ? 'bg-success/10 border-success/30 text-success' 
                      : 'bg-danger/10 border-danger/30 text-danger'
                  }`}>
                    {activeCase.approvedByOfficer ? (
                      <>
                        <Check className="w-6 h-6 mx-auto stroke-[2.5]" />
                        <span>RELEASE APPROVED BY OFFICER</span>
                      </>
                    ) : (
                      <>
                        <X className="w-6 h-6 mx-auto stroke-[2.5]" />
                        <span>PAYMENT CANCELLED & FROZEN</span>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <button
                      onClick={() => handleCaseAction(activeCase.caseId, 'APPROVE')}
                      className="w-full py-3 bg-success hover:bg-success/95 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-success/10 transition-all cursor-pointer"
                    >
                      <Check className="w-4 h-4 stroke-[3]" />
                      Release Escrow (Settle Payment)
                    </button>
                    
                    <button
                      onClick={() => handleCaseAction(activeCase.caseId, 'REJECT')}
                      className="w-full py-3 bg-danger hover:bg-danger/95 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-danger/10 transition-all cursor-pointer"
                    >
                      <X className="w-4 h-4 stroke-[3]" />
                      Reject Payment (Refund Customer)
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-500 font-bold text-sm">
            Select a Flagged Case from the sidebar to review evidence
          </div>
        )}

      </div>
    </div>
  );
};
export default OfficerDashboard;
