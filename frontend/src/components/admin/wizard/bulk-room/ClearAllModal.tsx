import React from "react";
import { Trash2 } from "lucide-react";

interface ClearAllModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  roomCount: number;
}

export default function ClearAllModal({ isOpen, onClose, onConfirm, roomCount }: ClearAllModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full shadow-2xl border border-gray-100 animate-in zoom-in-95 duration-300">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-[#8A4242]/5 rounded-full flex items-center justify-center text-[#8A4242] mb-6">
            <Trash2 size={32} />
          </div>
          <h3 className="text-xl font-bold text-[#8A4242] font-sora mb-2">Clear All Rooms?</h3>
          <p className="text-sm text-gray-500 font-medium leading-relaxed mb-8">
            This action will remove all <span className="font-bold text-[#8A4242]">{roomCount}</span> generated rooms. This cannot be undone.
          </p>
          
          <div className="flex gap-3 w-full">
            <button 
              onClick={onClose}
              className="flex-1 py-3.5 rounded-xl border-2 border-gray-200 text-gray-500 font-bold hover:bg-gray-50 transition-all text-sm font-sora"
            >
              Cancel
            </button>
            <button 
              onClick={onConfirm}
              className="flex-1 py-3.5 rounded-xl bg-[#8A4242] hover:bg-[#723636] font-bold text-white shadow-lg shadow-[#8A4242]/20 transition-all text-sm active:scale-95 font-sora"
            >
              Yes, Clear All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
