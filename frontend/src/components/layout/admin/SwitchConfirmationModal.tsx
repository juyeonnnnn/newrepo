'use client';

import React from "react";
import { X, RefreshCw, AlertCircle } from "lucide-react";

interface SwitchConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  targetName: string;
}

export default function SwitchConfirmationModal({ isOpen, onClose, onConfirm, targetName }: SwitchConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-[2.5rem] p-8 lg:p-10 max-w-sm w-full shadow-2xl border border-gray-100 animate-in zoom-in-95 duration-300 relative text-center">
        
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition">
          <X size={20} />
        </button>

        <div className="flex flex-col items-center">
          <div className="w-20 h-20 bg-[#F4F1EA] rounded-3xl flex items-center justify-center text-[#A34A4A] mb-8 shadow-sm">
            <RefreshCw size={40} className="animate-spin-slow" />
          </div>

          <h3 className="text-2xl font-bold text-[#A34A4A] font-sora mb-3 leading-tight">
            Switch View?
          </h3>
          
          <p className="text-sm text-gray-500 font-medium leading-relaxed mb-10">
            You are about to switch context to <br />
            <span className="font-bold text-[#A34A4A] text-base">{targetName}</span>
          </p>

          <div className="flex flex-col gap-3 w-full">
            <button 
              onClick={onConfirm}
              className="w-full py-4 rounded-2xl bg-[#7D9D74] hover:bg-[#6b8a63] font-bold text-white shadow-lg shadow-[#7D9D74]/20 transition-all text-sm font-sora active:scale-95"
            >
              Confirm Switch
            </button>
            <button 
              onClick={onClose}
              className="w-full py-4 rounded-2xl border-2 border-gray-100 text-gray-400 font-bold hover:bg-gray-50 transition-all text-sm font-sora active:scale-95"
            >
              Keep Current
            </button>
          </div>
        </div>

        <style jsx global>{`
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-spin-slow {
            animation: spin-slow 8s linear infinite;
          }
        `}</style>
      </div>
    </div>
  );
}
