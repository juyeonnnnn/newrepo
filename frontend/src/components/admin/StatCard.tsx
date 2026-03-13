import { StatData } from "@/services/adminService";
import { Users, ChevronRight } from "lucide-react";

export default function StatCard({ stat }: { stat: StatData }) {
  if (stat.type === 'occupancy') {
    return (
      <div className="bg-white rounded-3xl p-5 lg:p-6 shadow-sm flex items-center gap-4 lg:gap-6 flex-1 border border-gray-100 font-poppins">
        <div className="relative w-20 h-20 lg:w-28 lg:h-28 flex items-center justify-center shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="#F3F4F6"
              strokeWidth="10"
              fill="transparent"
            />
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="var(--primary-red)"
              strokeWidth="10"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 40}
              strokeDashoffset={2 * Math.PI * 40 * (1 - 0.82)}
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute font-bold text-lg lg:text-2xl font-sora left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">{stat.value}</span>
        </div>
        <div className="flex flex-col min-w-0">
          <h3 className="text-gray-500 font-bold text-sm lg:text-base font-sora truncate">{stat.label}</h3>
          <p className="text-gray-400 text-[10px] lg:text-xs mt-0.5 font-medium">Apple Place</p>
          <div className="mt-2 space-y-1">
            <p className="text-[11px] lg:text-sm font-bold text-primary-red whitespace-nowrap">• 142 occupied</p>
            <p className="text-[11px] lg:text-sm font-bold text-NestUP-green whitespace-nowrap">• 20 available</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-primary-red text-white rounded-3xl p-5 lg:p-6 shadow-sm flex items-center justify-between flex-1 relative overflow-hidden font-poppins min-h-[130px] lg:min-h-[140px]">
      <div className="flex flex-col z-10 min-w-0">
        <h2 className="text-4xl lg:text-6xl font-bold font-sora">{stat.value}</h2>
        <p className="text-xs lg:text-base font-bold mt-1 leading-tight max-w-[120px] lg:max-w-[150px] font-sora">
          {stat.label}
        </p>
        <button className="mt-4 bg-NestUP-green text-white px-3 lg:px-4 py-1.5 rounded-full text-[10px] lg:text-xs font-bold flex items-center gap-1.5 w-fit hover:opacity-90 transition font-poppins shadow-sm">
          <span>View all</span> <ChevronRight size={14} className="lg:w-4 lg:h-4" />
        </button>
      </div>
      <div className="absolute -right-2 -bottom-2 opacity-20 lg:opacity-40 lg:right-4 lg:bottom-4 pointer-events-none">
        <Users size={100} strokeWidth={1.5} className="lg:w-[120px] lg:h-[120px]" />
      </div>
    </div>
  );
}
