'use client';

import { useEffect, useState } from "react";
import { Search, Plus, Home, X } from "lucide-react";
import { getAllAccommodations, Accommodation } from "@/services/accommodationService";
import PropertyItem from "@/components/admin/PropertyItem";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import PropertyQuickView from "@/components/admin/property-actions/PropertyQuickView";

import { Suspense } from "react";

function AccommodationsList() {
  const [properties, setProperties] = useState<Accommodation[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const searchParams = useSearchParams();
  const router = useRouter();
  const viewId = searchParams.get("view");

  const closeDrawer = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("view");
    router.push(`/admin/accommodations?${params.toString()}`, { scroll: false });
  };

  useEffect(() => {
    // Fetch and show enough items to demo scrolling
    getAllAccommodations().then((data: Accommodation[]) => {
      setProperties([...data, ...data, ...data, ...data]); // 12 items total
    });
  }, []);

  const filteredProperties = properties.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-screen font-poppins flex flex-col p-4 pt-2 lg:p-6 overflow-hidden bg-transparent">
      
      {/* Folder Tab Header */}
      <div className="flex items-end mb-0 ml-4 relative z-20 shrink-0">
        <div className="bg-primary-red text-white py-2 px-6 rounded-t-2xl flex items-center gap-3 shadow-sm border-b-0">
          <span className="font-bold text-xs lg:text-sm font-sora tracking-wide">Properties</span>
          <button className="hover:bg-white/20 p-0.5 rounded-full transition">
            <X size={12} />
          </button>
        </div>
      </div>

      {/* Main Container - The "Folder Body" */}
      <div className="bg-[#F4F1EA] rounded-2xl rounded-tl-none p-4 lg:p-6 shadow-lg border border-gray-100 flex-1 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-700 -mt-[1px] overflow-hidden">
        
        {/* Header Area Inside Folder */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5 shrink-0">
          <h2 className="text-xl lg:text-2xl font-bold font-sora text-primary-red">All Properties</h2>
          
          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search property..." 
              className="w-full bg-white rounded-full py-2 px-5 shadow-sm border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-red/10 transition-all font-medium text-sm placeholder:text-gray-300 font-poppins"
            />
            <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-NestUP-green text-white p-1.5 rounded-full hover:opacity-90 transition shadow-sm">
              <Search size={14} />
            </button>
          </div>
        </div>

        {/* The White Table Area - Fills remaining space */}
        <div className="bg-white rounded-xl p-3 lg:p-5 flex-1 flex flex-col shadow-sm border border-gray-100/50 overflow-hidden">
          
          {/* Table Header (Desktop Only) - Aligned with Items */}
          <div className="hidden md:flex items-center justify-between bg-primary-red text-white py-3 px-6 lg:px-8 rounded-lg mb-4 shrink-0 shadow-sm border-b border-white/10 font-sora">
            <span className="w-[25%] font-bold text-xs tracking-wide uppercase">Dormitory</span>
            <span className="flex-1 font-bold text-xs tracking-wide uppercase px-4 text-center">Location</span>
            <span className="w-[15%] font-bold text-xs tracking-wide uppercase text-center">Capacity</span>
            <span className="w-[15%] font-bold text-xs tracking-wide uppercase text-center">Status</span>
            <span className="w-[15%] font-bold text-xs tracking-wide uppercase text-right">Action</span>
          </div>

          {/* List of Properties - SCROLLABLE AREA - FLEX-1 to fill the white box */}
          <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar space-y-1.5">
            {filteredProperties.length > 0 ? (
              filteredProperties.map((property, idx) => (
                <PropertyItem key={`${property.id}-${idx}`} property={property} />
              ))
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center gap-3 grayscale opacity-30">
                 <Home size={32} />
                 <p className="font-bold text-sm font-sora">No properties found</p>
              </div>
            )}
          </div>
        </div>

        {/* Add New Dorm Button - Fixed Bottom of Folder */}
        <div className="mt-5 shrink-0 flex justify-center">
          <Link href="/admin/accommodations/new" className="w-full md:w-1/2 bg-NestUP-green text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 text-base hover:opacity-95 active:scale-[0.98] transition shadow-md group font-sora">
             <span>Add New Dorm Record</span>
             <Plus size={18} className="group-hover:rotate-90 transition-transform" />
          </Link>
        </div>
      </div>
      
      <PropertyQuickView 
        propertyId={viewId}
        onClose={closeDrawer}
        properties={properties}
      />

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #E5E1D8;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #d1d5db;
        }
      `}</style>
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={
      <div className="h-screen flex items-center justify-center bg-[#F4F1EA]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary-red border-t-transparent rounded-full animate-spin"></div>
          <p className="font-sora font-bold text-primary-red">Loading properties...</p>
        </div>
      </div>
    }>
      <AccommodationsList />
    </Suspense>
  );
}
