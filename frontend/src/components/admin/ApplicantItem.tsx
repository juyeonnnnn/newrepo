import { Applicant } from "@/services/adminService";  
import { User, Eye } from "lucide-react";

export default function ApplicantItem({ applicant, hideProperty = false }: { applicant: Applicant, hideProperty?: boolean }) {
  return (
    <div className="bg-white rounded-2xl p-3 lg:p-4 shadow-sm border border-gray-100 flex items-center justify-between gap-4 mb-2 font-poppins hover:shadow-md transition-shadow">
      {/* Left side: Avatar and Info */}
      <div className="flex items-center gap-3 lg:gap-5 lg:w-[30%] shrink-0 min-w-0">
        <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-200 shrink-0">
          <User size={20} className="text-gray-400" />
        </div>
        <div className="min-w-0">
          <h4 className="font-bold text-sm lg:text-base text-primary-red font-sora truncate">{applicant.name}</h4>
          <p className="text-[10px] lg:text-xs text-gray-400 font-medium truncate">{applicant.email}</p>
        </div>
      </div>
      
      {/* Middle: Date Applied (Centered on desktop) */}
      <div className="hidden sm:flex flex-col text-center flex-1 px-1">
        <span className="text-[10px] lg:text-xs text-NestUP-green font-bold mb-0.5 whitespace-nowrap uppercase tracking-wider">Date applied</span>
        <span className="text-[10px] lg:text-xs text-black font-bold whitespace-nowrap">{applicant.dateApplied}</span>
      </div>

      {/* Middle: Applied For (Centered on desktop) */}
      <div className="hidden md:flex flex-col text-center flex-1 px-1">
        <span className="text-[10px] lg:text-xs text-NestUP-green font-bold mb-0.5 whitespace-nowrap uppercase tracking-wider">Applied For</span>
        <span className="text-[10px] lg:text-xs text-black font-bold truncate max-w-[150px] mx-auto">{applicant.appliedFor.join(', ')}</span>
      </div>

      {/* Middle: Property (Only in Global View) */}
      {applicant.property && !hideProperty && (
        <div className="hidden lg:flex flex-col text-center flex-1 px-1">
          <span className="text-[10px] text-primary-red font-bold mb-0.5 whitespace-nowrap uppercase tracking-wider">Property</span>
          <span className="text-[11px] text-gray-700 font-bold truncate max-w-[120px] mx-auto bg-primary-red/5 px-2 py-0.5 rounded-lg border border-primary-red/10">{applicant.property}</span>
        </div>
      )}

      {/* Right side: Button */}
      <div className="shrink-0 lg:w-[120px] flex justify-end">
        <button className="bg-NestUP-green text-white px-4 py-1.5 rounded-full text-[10px] lg:text-xs font-bold flex items-center gap-2 hover:opacity-90 transition font-poppins shadow-sm">
          <span>Review</span> <Eye size={14} />
        </button>
      </div>
    </div>
  );
}
