import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { RECENT_CONTACTS, SAVED_BENEFICIARIES } from '../data/dummyData';
import { ArrowLeft, Search, UserPlus, CreditCard, ChevronRight, HelpCircle } from 'lucide-react';

export const SendMoney = () => {
  const navigate = useNavigate();
  const { initiateTransfer, activeScenario, currentTransfer } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContact, setSelectedContact] = useState(null);
  const [upiId, setUpiId] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [step, setStep] = useState(1); // 1: Recipient Selection, 2: Amount Input
  const [error, setError] = useState('');

  // Synchronize state with Demo Scenario controller if active
  useEffect(() => {
    if (currentTransfer && step === 2) {
      setAmount(currentTransfer.amount ? currentTransfer.amount.toString() : '');
      setNote(currentTransfer.note || '');
    }
  }, [currentTransfer, step]);

  useEffect(() => {
    // If the active scenario switches, update the selected contact in Step 1
    if (activeScenario === 'WRONG_BENEFICIARY') {
      const match = { name: 'Rohan Varma', upiId: 'rohan.vermaa@okaxis', avatar: '' };
      setSelectedContact(match);
      setUpiId(match.upiId);
      setStep(2);
    } else if (activeScenario === 'SCAM_DETECTED') {
      const match = { name: 'SBI Reward Prize Pool', upiId: 'lottery.win99@okicici', avatar: '' };
      setSelectedContact(match);
      setUpiId(match.upiId);
      setStep(2);
    } else if (activeScenario === 'HIGH_RISK') {
      const match = { name: 'SBI KYC Helpdesk Office', upiId: 'sbi.verification.care@okaxis', avatar: '' };
      setSelectedContact(match);
      setUpiId(match.upiId);
      setStep(2);
    } else if (activeScenario === 'AMOUNT_ANOMALY') {
      const match = SAVED_BENEFICIARIES.find(b => b.id === 'b2'); // Priya Patel
      setSelectedContact(match);
      setUpiId(match.upiId);
      setStep(2);
    }
  }, [activeScenario]);

  const handleSelectContact = (contact) => {
    setSelectedContact(contact);
    setUpiId(contact.upiId);
    setStep(2);
    setError('');
  };

  const handleManualUpiSubmit = (e) => {
    e.preventDefault();
    if (!upiId || !upiId.includes('@')) {
      setError('Please enter a valid UPI ID (e.g. name@bank)');
      return;
    }
    const name = upiId.split('@')[0];
    setSelectedContact({ name, upiId, avatar: '' });
    setStep(2);
    setError('');
  };

  const handleContinue = () => {
    setError('');
    const amt = Number(amount);
    if (!amount || isNaN(amt) || amt <= 0) {
      setError('Please enter a valid transfer amount');
      return;
    }

    // Initialize transfer state in our React context
    initiateTransfer(selectedContact.upiId, selectedContact.name, amt, note);
    
    // Route directly to scanning screen
    navigate('/verify');
  };

  // Filter beneficiaries based on search query
  const filteredBeneficiaries = SAVED_BENEFICIARIES.filter(b => 
    b.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    b.upiId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col bg-white min-h-screen font-sans pb-12">
      {/* Header */}
      <div className="p-5 border-b border-slate-100 flex items-center gap-4 bg-white sticky top-0 z-20">
        <button 
          onClick={() => step === 2 ? setStep(1) : navigate('/dashboard')}
          className="p-1 rounded-full hover:bg-slate-50 text-sbi-dark transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-sm font-extrabold text-sbi-dark uppercase tracking-wider">
            {step === 1 ? 'Send Money' : 'Enter Amount'}
          </h2>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">SBI Unified Payments Interface</p>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        
        {/* Step 1: Select Recipient */}
        {step === 1 && (
          <div className="space-y-6 flex-1">
            {/* Search Box */}
            <div className="relative">
              <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search name, UPI ID, or account number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-bg border border-slate-100 focus:outline-none focus:border-sbi-primary text-xs font-medium placeholder-slate-400 transition-colors"
              />
            </div>

            {/* Quick Contacts Row */}
            <div className="space-y-2.5">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Recent Contacts</h3>
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
                {RECENT_CONTACTS.map((contact) => (
                  <button
                    key={contact.id}
                    onClick={() => handleSelectContact(contact)}
                    className="flex flex-col items-center gap-2 shrink-0 cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-200 shadow-sm relative">
                      <img src={contact.avatar} alt={contact.name} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-[10px] font-bold text-sbi-dark max-w-[64px] truncate">{contact.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Saved Beneficiaries list */}
            <div className="space-y-2.5 flex-1">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Saved Beneficiaries</h3>
              <div className="space-y-2">
                {filteredBeneficiaries.map((b) => (
                  <div
                    key={b.id}
                    onClick={() => handleSelectContact(b)}
                    className="p-3.5 rounded-2xl border border-slate-100 hover:border-sbi-secondary cursor-pointer flex items-center justify-between transition-colors bg-white shadow-premium"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-sbi-light text-sbi-primary font-bold text-sm flex items-center justify-center border border-sbi-primary/10 overflow-hidden">
                        {b.avatar ? (
                          <img src={b.avatar} alt={b.name} className="w-full h-full object-cover" />
                        ) : (
                          b.name.charAt(0)
                        )}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-sbi-dark">{b.name}</h4>
                        <p className="text-[10px] text-slate-400 font-medium mt-0.5">{b.upiId}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold bg-success-light text-success px-2 py-0.5 rounded-full">
                      Trusted
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Manual UPI ID Fallback Form */}
            <form onSubmit={handleManualUpiSubmit} className="pt-4 border-t border-slate-100 flex gap-2">
              <input
                type="text"
                placeholder="Enter new UPI ID (e.g. name@okaxis)..."
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl bg-bg border border-slate-100 focus:outline-none focus:border-sbi-primary text-xs font-medium placeholder-slate-400 transition-colors"
              />
              <button 
                type="submit"
                className="px-4 py-3 bg-sbi-primary hover:bg-sbi-primary/95 text-white rounded-xl text-xs font-bold flex items-center gap-1 transition-all"
              >
                <UserPlus className="w-4 h-4" />
                Add
              </button>
            </form>
            
            {error && (
              <p className="text-xs font-bold text-danger text-center bg-danger-light py-2 rounded-lg border border-danger/10">
                {error}
              </p>
            )}
          </div>
        )}

        {/* Step 2: Input Amount & Note */}
        {step === 2 && selectedContact && (
          <div className="space-y-6 flex-1 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Recipient summary */}
              <div className="p-4 rounded-2xl bg-bg border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-sbi-light text-sbi-primary font-bold text-sm flex items-center justify-center border border-sbi-primary/10 overflow-hidden">
                    {selectedContact.avatar ? (
                      <img src={selectedContact.avatar} alt={selectedContact.name} className="w-full h-full object-cover" />
                    ) : (
                      selectedContact.name.charAt(0)
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-sbi-dark">{selectedContact.name}</h4>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">{selectedContact.upiId}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setStep(1)}
                  className="text-[10px] font-bold text-sbi-secondary uppercase tracking-wider"
                >
                  Change
                </button>
              </div>

              {/* Amount Entry block */}
              <div className="space-y-2 text-center">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Enter Amount</p>
                <div className="relative inline-block w-full">
                  <span className="text-3xl font-extrabold text-sbi-dark absolute left-12 top-1/2 -translate-y-1/2">₹</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0"
                    autoFocus
                    className="w-full py-4 text-center text-4xl font-extrabold text-sbi-dark placeholder-slate-300 focus:outline-none bg-transparent"
                  />
                </div>
              </div>

              {/* Quick Amount suggestion chips */}
              <div className="flex justify-center gap-2">
                {[1000, 2000, 5000, 10000].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => setAmount(chip.toString())}
                    className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-100 hover:border-sbi-secondary text-xs font-bold text-slate-600 hover:text-sbi-primary transition-all"
                  >
                    +₹{chip.toLocaleString('en-IN')}
                  </button>
                ))}
              </div>

              {/* Note Text Box */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Add Message / Remarks</label>
                <input
                  type="text"
                  placeholder="e.g. Rent payment, Split bill..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-bg border border-slate-100 focus:outline-none focus:border-sbi-primary text-xs font-medium placeholder-slate-400 transition-colors"
                />
              </div>
            </div>

            {/* Error & Continue */}
            <div className="space-y-4">
              {error && (
                <p className="text-xs font-bold text-danger text-center bg-danger-light py-2 rounded-lg border border-danger/10">
                  {error}
                </p>
              )}

              <button
                onClick={handleContinue}
                className="w-full py-4 bg-sbi-primary hover:bg-sbi-primary/95 text-white rounded-2xl text-sm font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-sbi-primary/10"
              >
                Proceed Securely
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
export default SendMoney;
