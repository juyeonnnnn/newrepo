'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, X, AlertCircle } from 'lucide-react';

interface SuccessToastProps {
  show: boolean;
  message: string;
  onClose: () => void;
  duration?: number;
  type?: 'success' | 'error';
}

export default function SuccessToast({ show, message, onClose, duration = 3000, type = 'success' }: SuccessToastProps) {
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

  const isError = type === 'error';
  const themeColor = isError ? 'bg-primary-red' : 'bg-[#7D9D74]';
  const lightBg = isError ? 'bg-primary-red/10' : 'bg-[#7D9D74]/10';
  const iconColor = isError ? 'text-primary-red' : 'text-[#7D9D74]';

  return (
    <div className="fixed top-28 lg:top-8 left-0 lg:left-[var(--sidebar-width,0px)] right-0 z-[200] pointer-events-none flex justify-center px-4 transition-all duration-300">
      <div 
        className={`bg-white rounded-2xl shadow-2xl border border-gray-100 p-3 lg:p-4 pl-4 lg:pl-5 flex items-center gap-3 lg:gap-4 transition-all duration-500 pointer-events-auto w-full max-w-sm sm:max-w-md ${
          isVisible ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-4 opacity-0 scale-95'
        }`}
      >
        <div className={`w-10 h-10 rounded-xl ${lightBg} flex items-center justify-center ${iconColor} shrink-0`}>
          {isError ? (
            <AlertCircle size={24} />
          ) : (
            <CheckCircle2 size={24} />
          )}
        </div>
        
        <div className="flex flex-col pr-2 lg:pr-4 min-w-0 flex-1">
          <h5 className={`font-bold font-sora text-sm leading-tight ${isError ? 'text-primary-red' : 'text-gray-800'}`}>
            {isError ? 'Oops!' : 'Success!'}
          </h5>
          <p className="text-gray-500 font-poppins text-[10px] lg:text-xs font-semibold leading-relaxed break-words">{message}</p>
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
        <div className="absolute bottom-0 left-0 h-1 bg-gray-100 w-full overflow-hidden rounded-b-2xl">
           <div 
             className={`h-full ${themeColor} transition-all duration-[3000ms] ease-linear`}
             style={{ width: isVisible ? '100%' : '0%' }}
           />
        </div>
      </div>
    </div>
  );
}
