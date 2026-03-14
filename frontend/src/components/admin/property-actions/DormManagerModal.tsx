'use client';

import React, { useState } from "react";
import { UserPlus, Mail, ShieldCheck, X, Plus, Trash2 } from "lucide-react";

interface DormManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (emails: string[]) => void;
  propertyName: string;
}

export default function DormManagerModal({ isOpen, onClose, onConfirm, propertyName }: DormManagerModalProps) {
  const [emailInput, setEmailInput] = useState("");
  const [managerEmails, setManagerEmails] = useState<string[]>([]);
  const [isConfirming, setIsConfirming] = useState(false);

  if (!isOpen) return null;

  const handleAddEmail = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (emailInput.trim() && !managerEmails.includes(emailInput.trim())) {
      setManagerEmails([...managerEmails, emailInput.trim()]);
      setEmailInput("");
    }
  };

  const removeEmail = (email: string) => {
    setManagerEmails(managerEmails.filter(e => e !== email));
  };

  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (managerEmails.length > 0) {
      setIsConfirming(true);
    } else if (emailInput.trim()) {
      // If they didn't click "+" but clicked the main button
      const newEmail = emailInput.trim();
      if (!managerEmails.includes(newEmail)) {
        setManagerEmails([...managerEmails, newEmail]);
      }
      setIsConfirming(true);
      setEmailInput("");
    }
  };

  const handleFinalConfirm = () => {
    onConfirm(managerEmails);
    setManagerEmails([]);
    setEmailInput("");
    setIsConfirming(false);
    onClose();
  };

  const handleBack = () => {
    setIsConfirming(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-[2.5rem] p-6 lg:p-10 max-w-md w-full shadow-2xl border border-gray-100 animate-in zoom-in-95 duration-300 relative overflow-hidden">
        
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition">
          <X size={20} />
        </button>

        {!isConfirming ? (
          <div className="flex flex-col">
            <div className="w-16 h-16 bg-[#9AC1D9]/10 rounded-2xl flex items-center justify-center text-[#5A9AB5] mb-6">
              <UserPlus size={32} />
            </div>
            <h3 className="text-2xl font-bold text-[#8A4242] font-sora mb-2 text-left">Manage Dorm Managers</h3>
            <p className="text-sm text-gray-500 font-medium leading-relaxed mb-8 text-left font-poppins">
              Assign managers for <span className="font-bold text-[#8A4242]">{propertyName}</span>. They will have access to manage rooms and applications for this property.
            </p>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 font-sora">Manager&apos;s Email Address</label>
                <form onSubmit={handleAddEmail} className="relative flex gap-2">
                  <div className="relative flex-1">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9AC1D9]">
                      <Mail size={18} />
                    </div>
                    <input 
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="manager@nestup.com"
                      className="w-full bg-[#F4F1EA] border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-[#9AC1D9]/20 transition-all font-medium text-sm font-poppins"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="bg-[#9AC1D9] text-white p-4 rounded-2xl hover:bg-[#86AFC8] transition-colors shadow-sm active:scale-95"
                    title="Add to list"
                  >
                    <Plus size={20} />
                  </button>
                </form>
              </div>

              {/* Email List */}
              <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar pr-1">
                {managerEmails.map((email) => (
                  <div key={email} className="flex items-center justify-between bg-gray-50 p-3 px-4 rounded-xl border border-gray-100 animate-in slide-in-from-left-2 duration-200 font-poppins">
                    <span className="text-sm font-semibold text-gray-600 truncate mr-4">{email}</span>
                    <button onClick={() => removeEmail(email)} className="text-red-300 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                {managerEmails.length === 0 && !emailInput && (
                   <p className="text-[11px] text-gray-300 italic text-center py-2 font-medium font-poppins">No managers added yet.</p>
                )}
              </div>

              <button 
                onClick={handleInitialSubmit}
                disabled={managerEmails.length === 0 && !emailInput}
                className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg transition-all text-sm active:scale-95 font-sora ${
                  managerEmails.length === 0 && !emailInput 
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none' 
                    : 'bg-[#9AC1D9] hover:bg-[#86AFC8] shadow-[#9AC1D9]/20'
                }`}
              >
                Assign {managerEmails.length + (emailInput ? 1 : 0)} {managerEmails.length + (emailInput ? 1 : 0) === 1 ? 'Manager' : 'Managers'}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center py-4">
            <div className="w-20 h-20 bg-NestUP-green/10 rounded-full flex items-center justify-center text-NestUP-green mb-6 animate-bounce">
              <ShieldCheck size={40} />
            </div>
            <h3 className="text-2xl font-bold text-[#8A4242] font-sora mb-3">Final Confirmation</h3>
            <p className="text-sm text-gray-500 font-medium leading-relaxed mb-6 max-w-[320px] font-poppins">
              Confirm assigning the following as managers for <span className="font-bold text-[#8A4242]">{propertyName}</span>:
            </p>
            
            <div className="w-full bg-[#F4F1EA]/50 rounded-2xl p-4 mb-10 max-h-32 overflow-y-auto custom-scrollbar border border-gray-100/50">
              <ul className="space-y-2">
                {managerEmails.map(email => (
                  <li key={email} className="text-xs font-bold text-NestUP-green flex items-center gap-2 justify-center">
                    <Mail size={12} /> {email}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 w-full">
              <button 
                onClick={handleFinalConfirm}
                className="w-full py-4 rounded-2xl bg-NestUP-green hover:opacity-90 font-bold text-white shadow-lg shadow-NestUP-green/20 transition-all text-sm active:scale-95 font-sora"
              >
                Yes, Assign Managers
              </button>
              <button 
                onClick={handleBack}
                className="w-full py-4 rounded-2xl border-2 border-gray-100 text-gray-400 font-bold hover:bg-gray-50 transition-all text-sm font-sora"
              >
                Go Back
              </button>
            </div>
          </div>
        )}
      </div>
      
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #E5E1D8; border-radius: 10px; }
      `}</style>
    </div>
  );
}
