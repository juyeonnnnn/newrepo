import { Accommodation } from "@/services/accommodationService";
import { Building2, MapPin, Users, Edit3, ArrowRight } from "lucide-react";
import Link from "next/link";

interface PropertyItemProps {
  property: Accommodation;
}

export default function PropertyItem({ property }: PropertyItemProps) {
  const isDraft = property.status === 'Draft';

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-NestUP-green/10 text-NestUP-green';
      case 'Under Renovation': return 'bg-yellow-100 text-yellow-700';
      case 'Full': return 'bg-primary-red/10 text-primary-red';
      case 'Draft': return 'bg-gray-100 text-gray-400 italic';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className={`rounded-lg shadow-sm border p-2.5 lg:p-4 flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2 hover:shadow-md transition-all group font-poppins px-6 lg:px-8 ${isDraft ? 'bg-gray-50 border-dashed border-gray-300' : 'bg-white border-gray-100'}`}>
      
      {/* Property Name & Icon */}
      <div className="flex items-center gap-3 md:w-[25%] shrink-0">
        <div className={`w-9 h-9 rounded-md flex items-center justify-center text-primary-red shrink-0 group-hover:scale-105 transition-transform ${isDraft ? 'bg-gray-100' : 'bg-[#F4F1EA]'}`}>
          <Building2 size={18} className={isDraft ? 'text-gray-400' : ''} />
        </div>
        <div className="min-w-0">
          <h4 className={`font-bold text-[15px] lg:text-base font-sora truncate ${isDraft ? 'text-gray-400 italic' : 'text-foreground'}`}>{property.name}</h4>
          <div className="flex items-center gap-1 text-gray-400 md:hidden">
             <MapPin size={10} />
             <span className="text-[11px] truncate">{property.location}</span>
          </div>
        </div>
      </div>

      {/* Location (Desktop Only) */}
      <div className="hidden md:flex items-center gap-2 flex-1 px-4 font-bold text-[13px] lg:text-sm">
        <MapPin size={16} className="text-gray-300 shrink-0" />
        <span className={`truncate ${isDraft ? 'text-gray-400' : 'text-black'}`}>{property.location}</span>
      </div>

      {/* Capacity */}
      <div className="flex flex-col md:items-center md:w-[15%] px-2">
        <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest md:hidden mb-0.5">Capacity</span>
        <span className={`font-bold text-[13px] lg:text-sm ${isDraft ? 'text-gray-300' : 'text-black'}`}>{property.capacity}</span>
      </div>

      {/* Status */}
      <div className="flex md:justify-center md:w-[15%]">
        <span className={`px-3 py-1 rounded-full text-[11px] lg:text-xs font-bold leading-none ${getStatusColor(property.status)}`}>
          {property.status}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end md:w-[15%] gap-2 shrink-0">
        {isDraft ? (
          <Link
            href="/admin/accommodations/new"
            className="flex items-center gap-1.5 bg-primary-red/10 text-primary-red border border-primary-red/20 px-4 py-1.5 rounded-md text-[11px] lg:text-xs font-bold hover:bg-primary-red hover:text-white transition active:scale-95 shadow-sm whitespace-nowrap"
          >
            Continue <ArrowRight size={12} />
          </Link>
        ) : (
          <button className="flex items-center gap-1.5 bg-[#9AC1D9] text-white px-4 py-1.5 rounded-md text-[11px] lg:text-xs font-bold hover:opacity-90 transition active:scale-95 shadow-sm whitespace-nowrap">
            Edit <Edit3 size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
