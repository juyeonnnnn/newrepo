'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface SuccessToastProps {
  show: boolean;
  message: string;
  onClose: () => void;
  duration?: number;
}

export default function SuccessToast({ show, message, onClose, duration = 3000 }: SuccessToastProps) {
  const [isVisible, setIsVisible] = useState(false);

  const [prevShow, setPrevShow] = useState(show);
  if (show && !prevShow) {
    setPrevShow(show);
    setIsVisible(true);
  } else if (!show && prevShow) {
    setPrevShow(show);
  }

  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onClose, 300); // Wait for exit animation
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  if (!show && !isVisible) return null;

  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[200] pointer-events-none">
      <div 
        className={`bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 pl-5 flex items-center gap-4 transition-all duration-500 pointer-events-auto ${
          isVisible ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-4 opacity-0 scale-95'
        }`}
      >
        <div className="w-10 h-10 rounded-xl bg-[#7D9D74]/10 flex items-center justify-center text-[#7D9D74] shrink-0">
          <CheckCircle2 size={24} />
        </div>
        
        <div className="flex flex-col pr-4">
          <h5 className="font-bold text-gray-800 font-sora text-sm leading-tight">Success!</h5>
          <p className="text-gray-500 font-poppins text-xs font-semibold">{message}</p>
        </div>

        <button 
          onClick={() => {
            setIsVisible(false);
            setTimeout(onClose, 300);
          }}
          className="p-2 hover:bg-gray-50 rounded-lg transition text-gray-300 hover:text-gray-500"
        >
          <X size={16} />
        </button>

        {/* Progress Mini-bar */}
        <div className="absolute bottom-0 left-0 h-1 bg-[#7D9D74]/10 w-full overflow-hidden rounded-b-2xl">
           <div 
             className="h-full bg-[#7D9D74] transition-all duration-[3000ms] ease-linear"
             style={{ width: isVisible ? '100%' : '0%' }}
           />
        </div>
      </div>
    </div>
  );
}
