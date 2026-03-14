import { useState } from "react";
import { Accommodation } from "@/services/accommodationService";
import { Building2, MapPin, Edit3, ArrowRight } from "lucide-react";
import Link from "next/link";
import PropertyActionMenu from "./property-actions/PropertyActionMenu";
import DormManagerModal from "./property-actions/DormManagerModal";
import DeletePropertyModal from "./property-actions/DeletePropertyModal";
import SuccessToast from "@/components/ui/SuccessToast";
import { useRouter, useSearchParams } from "next/navigation";

interface PropertyItemProps {
  property: Accommodation;
}

export default function PropertyItem({ property }: PropertyItemProps) {
  const [showManagerModal, setShowManagerModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; message: string; isError?: boolean }>({ show: false, message: "" });
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const handleOpenQuickView = () => {
    if (isDraft) return; // Don't show quick view for drafts
    const params = new URLSearchParams(searchParams.toString());
    params.set("view", property.id);
    router.push(`/admin/accommodations?${params.toString()}`, { scroll: false });
  };
  
  const isDraft = property.status === 'Draft';
  // Check if occupied. In our mock, if capacity contains 'Full' or is not 0% (simplified logic for demo)
  const isOccupied = property.capacity !== '0% Full' && property.capacity !== '—';

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-NestUP-green/10 text-NestUP-green';
      case 'Under Renovation': return 'bg-yellow-100 text-yellow-700';
      case 'Full': return 'bg-primary-red/10 text-primary-red';
      case 'Draft': return 'bg-gray-100 text-gray-400 italic';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const handleManageManagers = (emails: string[]) => {
    const count = emails.length;
    setToast({ 
      show: true, 
      message: `${count} ${count === 1 ? 'manager has' : 'managers have'} been assigned to ${property.name}.` 
    });
  };

  const handleDeleteAttempt = () => {
    if (isOccupied) {
      setToast({ show: true, message: "Cannot delete property with occupied rooms!", isError: true });
    } else {
      setShowDeleteModal(true);
    }
  };

  const handleConfirmDelete = () => {
    setToast({ show: true, message: `${property.name} has been deleted.` });
    setShowDeleteModal(false);
  };

  return (
    <>
      <div 
        onClick={handleOpenQuickView}
        className={`rounded-lg shadow-sm border p-2.5 lg:p-4 flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2 hover:shadow-md transition-all group font-poppins px-6 lg:px-8 cursor-pointer ${isDraft ? 'bg-gray-50 border-dashed border-gray-300' : 'bg-white border-gray-100'}`}
      >
        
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
              className="flex items-center gap-1.5 bg-NestUP-green/10 text-NestUP-green border border-NestUP-green/20 px-4 py-1.5 rounded-md text-xs font-bold hover:bg-NestUP-green hover:text-white transition active:scale-95 shadow-sm whitespace-nowrap font-sora uppercase tracking-tight"
            >
              Continue <ArrowRight size={12} />
            </Link>
          ) : (
            <>
              <Link 
                href={`/admin/accommodations/edit/${property.id}`}
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 bg-[#9AC1D9] text-white px-4 py-1.5 rounded-md text-[11px] lg:text-xs font-bold hover:opacity-90 transition active:scale-95 shadow-sm whitespace-nowrap"
              >
                Edit <Edit3 size={14} />
              </Link>
              <div onClick={(e) => e.stopPropagation()}>
                <PropertyActionMenu 
                  onManageManager={() => setShowManagerModal(true)}
                  onDelete={handleDeleteAttempt}
                  isOccupied={isOccupied}
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Modals */}
      <DormManagerModal 
        isOpen={showManagerModal}
        onClose={() => setShowManagerModal(false)}
        onConfirm={handleManageManagers}
        propertyName={property.name}
      />

      <DeletePropertyModal 
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
        propertyName={property.name}
      />

      {/* Toast (Reuse SuccessToast but handle error color via props later or just use as is for now as requested 'use existing') */}
      <SuccessToast 
        show={toast.show}
        message={toast.message}
        type={toast.isError ? 'error' : 'success'}
        onClose={() => setToast({ ...toast, show: false })}
      />
    </>
  );
}
