import { MaintenanceTask } from "@/services/adminService";

export default function MaintenanceItem({ task }: { task: MaintenanceTask }) {
  return (
    <div className="bg-white rounded-2xl p-3 lg:p-4 shadow-sm border border-gray-100 flex items-center justify-between gap-4 mb-2 font-poppins hover:shadow-md transition-shadow">
      {/* Left side: Room and Issue (Fixed width on desktop) */}
      <div className="lg:w-[25%] shrink-0 min-w-0">
        <h4 className="font-bold text-sm lg:text-base text-primary-red font-sora block truncate">{task.room}</h4>
        <p className="text-[10px] lg:text-xs text-black font-bold truncate">{task.issue}</p>
      </div>

      {/* Middle: Date Reported (Centered on desktop) */}
      <div className="hidden sm:flex flex-col text-center flex-1 px-2">
        <span className="text-[10px] lg:text-xs text-NestUP-green font-bold mb-0.5 whitespace-nowrap uppercase tracking-wider">Date reported</span>
        <span className="text-[10px] lg:text-xs text-black font-bold whitespace-nowrap">{task.dateReported}</span>
      </div>

      {/* Right side: Scheduled info (Centered on desktop) */}
      <div className="flex flex-col text-center flex-1 px-2">
        <span className="text-[10px] lg:text-xs text-NestUP-green font-bold mb-0.5 whitespace-nowrap uppercase tracking-wider">Scheduled on</span>
        <span className="text-[10px] lg:text-xs text-black font-bold whitespace-nowrap">{task.scheduledOn}</span>
      </div>

      {/* End: Status Dot (Fixed width on desktop) */}
      <div className="lg:w-[40px] flex items-center justify-end shrink-0">
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400 shadow-sm"></div>
      </div>
    </div>
  );
}
