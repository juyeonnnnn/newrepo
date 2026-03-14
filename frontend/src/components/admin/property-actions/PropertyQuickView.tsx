'use client';

import React, { useEffect, useState } from "react";
import { X, TrendingUp, AlertCircle, Users, CreditCard, ChevronDown, ChevronRight, Edit3 } from "lucide-react";
import { Accommodation, exportPropertyToCSV } from "@/services/accommodationService";
import Link from "next/link";
import Image from "next/image";
import DormManagerModal from "./DormManagerModal";

interface QuickViewProps {
  propertyId: string | null;
  onClose: () => void;
  properties: Accommodation[];
}

export default function PropertyQuickView({ propertyId, onClose, properties }: QuickViewProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);
  const [showManagerModal, setShowManagerModal] = useState(false);

  const property = properties.find(p => p.id === propertyId);

  const handleExport = () => {
    if (property) exportPropertyToCSV(property);
  };

  useEffect(() => {
    if (propertyId) {
      setTimeout(() => {
        setIsVisible(true);
        setActiveAccordion(null); // Reset accordion on open
      }, 10);
    } else {
      setTimeout(() => {
        setIsVisible(false);
      }, 0);
    }
  }, [propertyId]);

  if (!propertyId || !property) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/20 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />

      {/* Side Sheet / Bottom Sheet */}
      <div className={`
        fixed z-[70] shadow-2xl transition-all duration-500 ease-out bg-[#FDFCF8] flex flex-col font-poppins
        /* Mobile: Bottom Sheet */
        inset-x-0 bottom-0 h-[85vh] rounded-t-[2.5rem]
        /* Desktop: Side Sheet */
        md:inset-y-0 md:right-0 md:left-auto md:h-full md:w-[450px] md:rounded-t-none
        ${isVisible 
          ? 'translate-y-0 md:translate-x-0' 
          : 'translate-y-full md:translate-y-0 md:translate-x-full'}
      `}>
        {/* Mobile Drag Handle */}
        <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mt-3 md:hidden shrink-0" />

        {/* Hero Image Section */}
        {property.dormImages && property.dormImages.length > 0 && (
          <div className="w-full h-48 relative overflow-hidden shrink-0">
             <Image 
               src={property.dormImages[0]} 
               alt={property.name} 
               fill 
               className="object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
             <div className="absolute bottom-4 left-6">
                <span className="bg-white/90 backdrop-blur-sm text-[#171717] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                   {property.gender || 'Coed'}
                </span>
             </div>
          </div>
        )}

        {/* Sticky Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white shrink-0">
          <div>
             <h3 className="text-xl font-bold font-sora text-[#171717]">{property.name}</h3>
             <div className="flex items-center gap-2 mt-1">
                <span className={`w-2 h-2 rounded-full ${property.status === 'Active' ? 'bg-NestUP-green' : 'bg-primary-red'} shadow-[0_0_8px_rgba(125,157,116,0.4)]`} />
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{property.status}</span>
             </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition text-gray-400"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
          
          {/* Top 3 Critical Metrics (Metric Ribbon) */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
              <div className="w-8 h-8 rounded-lg bg-NestUP-green/10 flex items-center justify-center text-NestUP-green mb-2">
                <Users size={16} />
              </div>
              <span className="text-xl font-bold font-sora text-[#171717]">{property.capacity !== '—' ? property.capacity : '0%'}</span>
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">Occupancy</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
              <div className="w-8 h-8 rounded-lg bg-[#9AC1D9]/10 flex items-center justify-center text-[#9AC1D9] mb-2">
                <CreditCard size={16} />
              </div>
              <span className="text-xl font-bold font-sora text-[#171717]">₱45.2k</span>
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">Est. Revenue</span>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
              <div className="w-8 h-8 rounded-lg bg-primary-red/10 flex items-center justify-center text-primary-red mb-2">
                <AlertCircle size={16} />
              </div>
              <span className="text-xl font-bold font-sora text-[#171717]">3</span>
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">Urgent</span>
            </div>
          </div>

          {/* Urgent Alerts Section (Progressive Disclosure) */}
          <div className="mb-8">
             <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1 font-sora">Critical Alerts</h4>
             <div className="space-y-2">
                <div className="bg-primary-red/5 border border-primary-red/10 p-4 rounded-2xl flex items-start gap-3">
                   <div className="w-8 h-8 rounded-full bg-primary-red/10 flex items-center justify-center text-primary-red shrink-0">
                      <TrendingUp size={16} />
                   </div>
                   <div className="flex-1">
                      <p className="text-xs font-bold text-[#171717] font-sora">High Vacancy Warning</p>
                      <p className="text-[11px] text-gray-500 mt-0.5 leading-relaxed font-poppins">2 tenants moving out this weekend. Consider listing new rooms.</p>
                   </div>
                </div>
             </div>
          </div>

          {/* Details Section */}
          <div className="mb-8">
             <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1 font-sora">Building Details</h4>
             <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 font-poppins">
                <p className="text-xs text-gray-500 leading-relaxed italic mb-4">
                   &quot;{property.description || 'No description provided.'}&quot;
                </p>
                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest font-sora">Location</span>
                      <p className="text-[11px] font-bold text-[#171717] mt-1 line-clamp-2">{property.location}</p>
                   </div>
                   <div>
                      <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest font-sora">Gender Design.</span>
                      <p className="text-[11px] font-bold text-[#171717] mt-1">{property.gender || 'Any'}</p>
                   </div>
                </div>
             </div>
          </div>

          {/* Granular Sections (Accordion / Progressives) */}
          <div className="space-y-3">
            {/* Rooms Accordion */}
            <div className="border border-gray-100 rounded-2xl overflow-hidden bg-white">
               <button 
                 onClick={() => setActiveAccordion(activeAccordion === 'rooms' ? null : 'rooms')}
                 className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
               >
                 <div className="flex items-center gap-3">
                    <span className="text-sm font-bold font-sora text-[#171717]">Room Inventory</span>
                    <span className="bg-gray-100 text-gray-500 text-[10px] px-2 py-0.5 rounded-full">12 Rooms</span>
                 </div>
                 <ChevronDown size={18} className={`text-gray-400 transition-transform ${activeAccordion === 'rooms' ? 'rotate-180' : ''}`} />
               </button>
               {activeAccordion === 'rooms' && (
                 <div className="p-5 pt-0 space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                         <div>
                            <p className="text-xs font-bold text-[#171717]">Room 10{i}</p>
                            <p className="text-[10px] text-gray-400">Quadruple Shared</p>
                         </div>
                         <div className="text-right">
                            <p className="text-[11px] font-bold text-NestUP-green">Available</p>
                            <p className="text-[9px] text-gray-400">₱4,500/mo</p>
                         </div>
                      </div>
                    ))}
                    <button className="w-full py-2 text-xs font-bold text-primary-red hover:underline">View full inventory</button>
                 </div>
               )}
            </div>

            {/* Applications Accordion */}
            <div className="border border-gray-100 rounded-2xl overflow-hidden bg-white">
               <button 
                 onClick={() => setActiveAccordion(activeAccordion === 'apps' ? null : 'apps')}
                 className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
               >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold font-sora text-[#171717]">Recent Applications</span>
                    <span className="bg-primary-red/10 text-primary-red text-[10px] px-2 py-0.5 rounded-full font-bold">3 New</span>
                 </div>
                 <ChevronDown size={18} className={`text-gray-400 transition-transform ${activeAccordion === 'apps' ? 'rotate-180' : ''}`} />
               </button>
               {activeAccordion === 'apps' && (
                 <div className="p-5 pt-0 space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="flex items-center gap-3 py-2">
                       <div className="w-8 h-8 rounded-full bg-gray-100 shrink-0" />
                       <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-[#171717] truncate">Alex Johnson</p>
                          <p className="text-[10px] text-gray-400">Applied for Solo Room</p>
                       </div>
                       <ChevronRight size={14} className="text-gray-300" />
                    </div>
                 </div>
               )}
            </div>

            {/* Managers Accordion */}
            <div className="border border-gray-100 rounded-2xl overflow-hidden bg-white">
               <button 
                 onClick={() => setActiveAccordion(activeAccordion === 'managers' ? null : 'managers')}
                 className="w-full px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
               >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold font-sora text-[#171717]">Managers</span>
                    <span className="bg-[#9AC1D9]/10 text-[#9AC1D9] text-[10px] px-2 py-0.5 rounded-full font-bold">
                       {property.managers?.length || 0}
                    </span>
                 </div>
                 <ChevronDown size={18} className={`text-gray-400 transition-transform ${activeAccordion === 'managers' ? 'rotate-180' : ''}`} />
               </button>
               {activeAccordion === 'managers' && (
                 <div className="p-5 pt-0 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                    {property.managers && property.managers.length > 0 ? (
                      property.managers.map((m, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-[#9AC1D9]/20 flex items-center justify-center text-[#9AC1D9] font-bold text-[10px]">
                              {m.name.charAt(0)}
                           </div>
                           <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold text-[#171717] truncate">{m.name}</p>
                              <p className="text-[10px] text-gray-400">{m.email}</p>
                           </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-[11px] text-gray-400 italic text-center py-2">No managers assigned yet.</p>
                    )}
                    <button 
                      onClick={() => setShowManagerModal(true)}
                      className="w-full py-2.5 rounded-xl border border-dashed border-[#9AC1D9] text-[#9AC1D9] font-bold text-xs hover:bg-[#9AC1D9]/5 transition-colors"
                    >
                       + Add New Manager
                    </button>
                 </div>
               )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-white border-t border-gray-100 flex gap-3 shrink-0">
          <Link 
            href={`/admin/accommodations/edit/${property.id}`}
            className="flex-1 flex items-center justify-center gap-2 bg-[#9AC1D9] text-white py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-[#9AC1D9]/20 active:scale-[0.98] transition hover:opacity-95"
          >
            <Edit3 size={16} /> Edit Property
          </Link>
          <button 
            onClick={handleExport}
            className="flex-1 flex items-center justify-center bg-gray-100 text-gray-600 py-3.5 rounded-2xl font-bold text-sm active:scale-[0.98] transition hover:bg-gray-200"
          >
            Export Data
          </button>
        </div>
      </div>

      <DormManagerModal 
        isOpen={showManagerModal}
        onClose={() => setShowManagerModal(false)}
        onConfirm={() => {}} // Integration with actual update service needed here
        propertyName={property.name}
      />

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #E5E1D8; border-radius: 10px; }
      `}</style>
    </>
  );
}
