import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { ArrowLeft, FileText, CheckCircle, ShieldCheck, ChevronRight, Send, HelpCircle, Loader2 } from 'lucide-react';

export const RecoveryAssistant = () => {
  const navigate = useNavigate();
  const { incidents, submitIncidentReport } = useApp();

  const [selectedIncident, setSelectedIncident] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successCaseId, setSuccessCaseId] = useState('');

  // Form Fields for Complaint prefill editing
  const [accountDebited, setAccountDebited] = useState('SBI ...4892');
  const [receiverBank, setReceiverBank] = useState('ICICI Bank (Escrow Hold)');
  const [complaintType, setComplaintType] = useState('UPI Fraudulent Transaction');
  const [evidence, setEvidence] = useState('');

  const handleOpenPrefill = (incident) => {
    setSelectedIncident(incident);
    setEvidence(incident.prefilledData?.supportingEvidence || '');
    setSuccessCaseId('');
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Package complaint details
    const form = {
      accountDebited,
      receiverUpi: selectedIncident.targetRecipient,
      receiverName: selectedIncident.targetName,
      amount: selectedIncident.amount,
      incidentType: selectedIncident.threatType,
      evidenceLogs: evidence
    };

    const res = await submitIncidentReport(form);
    setIsSubmitting(false);
    
    if (res.success) {
      setSuccessCaseId(res.caseId);
      // Automatically refresh selected incident
      setSelectedIncident(null);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white min-h-screen font-sans pb-24">
      {/* Header */}
      <div className="p-5 border-b border-slate-100 flex items-center gap-4 bg-white sticky top-0 z-20">
        <button 
          onClick={() => selectedIncident ? setSelectedIncident(null) : navigate('/dashboard')}
          className="p-1 rounded-full hover:bg-slate-50 text-sbi-dark transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-sm font-extrabold text-sbi-dark uppercase tracking-wider">
            {selectedIncident ? 'Scam Recovery Form' : 'Recovery Assistant'}
          </h2>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Automated Asset Reclaim</p>
        </div>
      </div>

      <div className="p-5 space-y-6 flex-1 overflow-y-auto">
        
        <AnimatePresence>
          {!selectedIncident ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Banner summary */}
              <div className="p-4 rounded-2xl bg-success-light/40 border border-success/15 flex gap-3 glow-success">
                <ShieldCheck className="w-5 h-5 text-success shrink-0 mt-0.5" />
                <p className="text-xs text-success-dark font-medium leading-relaxed">
                  Excellent! AI Guardian successfully intercepted high-risk scams. Funds are held in SBI Escrow. Follow the wizard below to file claims.
                </p>
              </div>

              {/* Incidents tracking grid */}
              <div className="space-y-3">
                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Protection Tickets</h3>
                
                {incidents.length === 0 ? (
                  <div className="p-6 text-center border border-dashed border-slate-200 rounded-2xl text-xs text-slate-400">
                    No intercepted incidents or pending claims found.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {incidents.map((ticket) => (
                      <div 
                        key={ticket.caseId}
                        className="p-4.5 rounded-2xl border border-slate-100 bg-white shadow-premium space-y-3.5"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[9px] font-extrabold text-danger bg-danger-light px-2 py-0.5 rounded border border-danger/10">
                              {ticket.threatType}
                            </span>
                            <h4 className="text-xs font-bold text-sbi-dark mt-2">
                              Target: {ticket.targetName}
                            </h4>
                            <p className="text-[9px] text-slate-400 font-mono mt-0.5">{ticket.targetRecipient}</p>
                          </div>
                          
                          <div className="text-right">
                            <span className="text-xs font-extrabold text-sbi-dark">₹{ticket.amount.toLocaleString()}</span>
                            <p className="text-[9px] text-slate-400 mt-0.5">{ticket.date}</p>
                          </div>
                        </div>

                        {/* Track stages */}
                        <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-slate-100">
                          {[
                            { name: 'Funds Frozen', active: ticket.recoveryStage === 'FUNDS_FROZEN' || ticket.recoveryStage === 'DISPUTE_FILED' || ticket.recoveryStage === 'RECLAIMED' },
                            { name: 'Dispute Filed', active: ticket.recoveryStage === 'DISPUTE_FILED' || ticket.recoveryStage === 'RECLAIMED' },
                            { name: 'Reclaimed', active: ticket.recoveryStage === 'RECLAIMED' }
                          ].map((stage, sIdx) => (
                            <div key={sIdx} className="space-y-1">
                              <div className={`h-1.5 rounded-full ${stage.active ? 'bg-success' : 'bg-slate-100'}`} />
                              <span className={`text-[8px] font-bold uppercase tracking-wider ${stage.active ? 'text-success' : 'text-slate-400'}`}>
                                {stage.name}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Submit Button to open prefill */}
                        <div className="pt-2 flex justify-end">
                          <button
                            onClick={() => handleOpenPrefill(ticket)}
                            className="px-3.5 py-2 bg-sbi-primary hover:bg-sbi-primary/95 text-white rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 transition-all shadow-md shadow-sbi-primary/10"
                          >
                            Open Prefilled Complaint
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            /* Step 2: Prefilled Form Editing & Submission */
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
            >
              {/* Telemetry metadata card */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-sbi-dark">
                  <span>Incident Reference:</span>
                  <span className="font-mono text-danger">{selectedIncident.caseId}</span>
                </div>
                <div className="flex justify-between items-center text-xs font-bold text-slate-500">
                  <span>Blocked Target Recipient:</span>
                  <span>{selectedIncident.targetName} ({selectedIncident.targetRecipient})</span>
                </div>
                <div className="flex justify-between items-center text-xs font-bold text-slate-500 border-t border-slate-200/50 pt-2">
                  <span>Disputed Amount:</span>
                  <span>₹{selectedIncident.amount.toLocaleString()}</span>
                </div>
              </div>

              {/* Form inputs */}
              <form onSubmit={handleFormSubmit} className="space-y-4">
                {/* Account debited */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Debit Account details</label>
                  <input
                    type="text"
                    value={accountDebited}
                    onChange={(e) => setAccountDebited(e.target.value)}
                    className="w-full px-4.5 py-3 rounded-xl bg-bg border border-slate-100 text-xs font-semibold focus:outline-none focus:border-sbi-primary"
                    required
                  />
                </div>

                {/* Receiver Bank details */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Receiver Institution</label>
                  <input
                    type="text"
                    value={receiverBank}
                    onChange={(e) => setReceiverBank(e.target.value)}
                    className="w-full px-4.5 py-3 rounded-xl bg-bg border border-slate-100 text-xs font-semibold focus:outline-none focus:border-sbi-primary"
                    required
                  />
                </div>

                {/* Dispute Type */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Dispute Classification</label>
                  <input
                    type="text"
                    value={complaintType}
                    onChange={(e) => setComplaintType(e.target.value)}
                    className="w-full px-4.5 py-3 rounded-xl bg-bg border border-slate-100 text-xs font-semibold focus:outline-none focus:border-sbi-primary"
                    required
                  />
                </div>

                {/* Evidence logs prefilled */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">AI Telemetry Evidence Logs</label>
                  <textarea
                    rows={4}
                    value={evidence}
                    onChange={(e) => setEvidence(e.target.value)}
                    className="w-full px-4.5 py-3 rounded-xl bg-bg border border-slate-100 text-xs font-semibold focus:outline-none focus:border-sbi-primary leading-relaxed resize-none"
                    required
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-sbi-primary hover:bg-sbi-primary/95 text-white rounded-2xl text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-sbi-primary/10 transition-all"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Filing Cyber Claim...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit to SBI & National Portals
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Track Complaint response */}
        <AnimatePresence>
          {successCaseId && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="p-4.5 rounded-2xl border border-success/20 bg-success-light/10 text-center space-y-3 glow-success"
            >
              <CheckCircle className="w-10 h-10 text-success mx-auto" />
              <div>
                <h4 className="text-sm font-extrabold text-sbi-dark">Dispute Filed Successfully</h4>
                <p className="text-xs text-slate-500 mt-1">Claim logged with SBI and National Cyber Portal</p>
              </div>
              <div className="p-2.5 bg-white border border-success/10 rounded-xl">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Reference Case ID</span>
                <span className="text-xs font-extrabold text-sbi-dark font-mono block mt-0.5">{successCaseId}</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-normal">
                Funds remain frozen in ICICI recipient escrow holding. The recipient bank is instructed to return assets within 24 working hours.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
export default RecoveryAssistant;
