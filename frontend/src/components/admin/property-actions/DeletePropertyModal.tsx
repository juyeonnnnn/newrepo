'use client';

import React from "react";
import { AlertTriangle, Trash2, X } from "lucide-react";

interface DeletePropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  propertyName: string;
}

export default function DeletePropertyModal({ isOpen, onClose, onConfirm, propertyName }: DeletePropertyModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300 font-poppins">
      <div className="bg-white rounded-[2.5rem] p-8 lg:p-10 max-w-sm w-full shadow-2xl border border-gray-100 animate-in zoom-in-95 duration-300 relative text-center">
        
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition">
          <X size={20} />
        </button>

        <div className="flex flex-col items-center">
          <div className="w-20 h-20 bg-primary-red/5 rounded-full flex items-center justify-center text-primary-red mb-6">
            <div className="relative">
              <Trash2 size={40} />
              <div className="absolute -top-1 -right-1 bg-white rounded-full p-1 shadow-sm">
                <AlertTriangle size={16} className="text-amber-500" />
              </div>
            </div>
          </div>
          
          <h3 className="text-2xl font-bold text-[#8A4242] font-sora mb-3">Delete Property?</h3>
          <p className="text-sm text-gray-500 font-medium leading-relaxed mb-10">
            You are about to permanently delete <span className="font-bold text-primary-red">{propertyName}</span>. This action cannot be reversed and all data associated will be lost.
          </p>
          
          <div className="flex flex-col gap-3 w-full">
            <button 
              onClick={onConfirm}
              className="w-full py-4 rounded-2xl bg-primary-red hover:bg-[#8A4242] font-bold text-white shadow-lg shadow-primary-red/20 transition-all text-sm active:scale-95 font-sora"
            >
              Confirm Deletion
            </button>
            <button 
              onClick={onClose}
              className="w-full py-4 rounded-2xl border-2 border-gray-100 text-gray-400 font-bold hover:bg-gray-50 transition-all text-sm font-sora"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
