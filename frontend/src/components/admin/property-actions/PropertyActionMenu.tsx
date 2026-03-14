'use client';

import React, { useState, useRef, useEffect } from "react";
import { MoreHorizontal, UserPlus, Trash2, ChevronRight } from "lucide-react";

interface PropertyActionMenuProps {
  onManageManager: () => void;
  onDelete: () => void;
  isOccupied: boolean;
}

export default function PropertyActionMenu({ onManageManager, onDelete, isOccupied }: PropertyActionMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`p-2 rounded-lg transition-all ${isOpen ? 'bg-gray-100 text-primary-red' : 'text-gray-400 hover:bg-gray-50 hover:text-gray-600'}`}
      >
        <MoreHorizontal size={20} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-[50] animate-in fade-in slide-in-from-top-2 duration-200">
          <button 
            onClick={() => {
              onManageManager();
              setIsOpen(false);
            }}
            className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-50 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#9AC1D9]/10 text-[#5A9AB5] group-hover:scale-110 transition-transform">
                <UserPlus size={16} />
              </div>
              <span className="text-xs font-bold text-gray-600 font-sora">Manage Dorm Manager</span>
            </div>
            <ChevronRight size={14} className="text-gray-300" />
          </button>

          <div className="h-[1px] bg-gray-50 mx-4 my-1" />

          <button 
            onClick={() => {
              onDelete();
              setIsOpen(false);
            }}
            className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-red-50 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-red-50 text-red-400 group-hover:scale-110 transition-transform">
                <Trash2 size={16} />
              </div>
              <span className="text-xs font-bold text-gray-600 font-sora">Delete Property</span>
            </div>
            {isOccupied && (
              <span className="text-[8px] font-bold text-red-300 uppercase tracking-tighter bg-red-50 px-1.5 py-0.5 rounded border border-red-100">Occupied</span>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
