'use client';

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Search, Building2, Globe, Check } from "lucide-react";
import { useProperty } from "@/context/PropertyContext";

export default function PropertySwitcher() {
  const { activeProperty, properties, switchProperty, role } = useProperty();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredProperties = properties.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative mb-6 shrink-0" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl transition-all border-2 ${
          isOpen ? 'bg-white border-primary-red shadow-lg' : 'bg-[#F4F1EA] border-transparent hover:border-gray-200'
        }`}
      >
        <div className="flex items-center gap-3 overflow-hidden">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
            activeProperty ? 'bg-primary-red/10 text-primary-red' : 'bg-NestUP-green/10 text-NestUP-green'
          }`}>
             {activeProperty ? <Building2 size={20} /> : <Globe size={20} />}
          </div>
          <div className="text-left overflow-hidden">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1 font-sora">
              {activeProperty ? 'Active Property' : 'Portfolio View'}
            </p>
            <h4 className="font-bold text-sm lg:text-base font-sora truncate leading-none text-[#171717]">
              {activeProperty ? activeProperty.name : 'All Properties'}
            </h4>
          </div>
        </div>
        <ChevronDown size={18} className={`text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-3 bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 z-[100] p-4 animate-in zoom-in-95 duration-200 overflow-hidden">
          {/* Search Bar - only if properties > 5 */}
          {properties.length > 5 && (
            <div className="relative mb-4">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
              <input 
                type="text"
                placeholder="Search properties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#F4F1EA] border-none rounded-xl py-3 pl-11 pr-4 text-xs font-bold focus:ring-1 focus:ring-primary-red/20 outline-none font-poppins"
              />
            </div>
          )}

          <div className="space-y-1 max-h-72 overflow-y-auto custom-scrollbar pr-1">
            {/* Global Option - Only for Landlords */}
            {role === 'landlord' && (
              <>
                <button 
                  onClick={() => { switchProperty(null); setIsOpen(false); }}
                  className={`w-full flex items-center justify-between p-3 rounded-xl transition-colors ${
                    !activeProperty ? 'bg-primary-red/5 text-primary-red' : 'hover:bg-gray-50 text-gray-500'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Globe size={18} />
                    <span className="text-sm font-bold font-sora">Global Portfolio</span>
                  </div>
                  {!activeProperty && <Check size={16} className="text-primary-red" />}
                </button>
                <div className="h-[1px] bg-gray-50 my-2 mx-2" />
              </>
            )}

            {/* List */}
            {filteredProperties.map((p) => (
              <button 
                key={p.id}
                onClick={() => { switchProperty(p.id); setIsOpen(false); }}
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
                  activeProperty?.id === p.id ? 'bg-primary-red/5 text-[#8A4242]' : 'hover:bg-gray-50 text-gray-600'
                }`}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${activeProperty?.id === p.id ? 'bg-primary-red/10' : 'bg-gray-100'}`}>
                    <Building2 size={14} />
                  </div>
                  <div className="text-left overflow-hidden">
                     <p className="text-sm font-bold font-sora truncate">{p.name}</p>
                     <p className="text-[10px] text-gray-400 font-bold uppercase">{p.capacity}</p>
                  </div>
                </div>
                {activeProperty?.id === p.id && <Check size={16} className="text-primary-red" />}
              </button>
            ))}
          </div>
        </div>
      )}
      
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #E5E1D8; border-radius: 10px; }
      `}</style>
    </div>
  );
}
