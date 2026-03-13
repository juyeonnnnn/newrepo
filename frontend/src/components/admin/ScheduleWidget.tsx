import { ScheduleEvent } from "@/services/adminService";
import { Plus } from "lucide-react";

export default function ScheduleWidget({ events }: { events: ScheduleEvent[] }) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'cleaning': return 'border-blue-400';
      case 'move-in': return 'border-green-400';
      case 'move-out': return 'border-red-400';
      case 'maintenance': return 'border-yellow-400';
      default: return 'border-gray-400';
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 lg:p-7 shadow-sm font-poppins">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg lg:text-xl font-bold font-sora text-foreground">Today&apos;s Schedule</h3>
        <button className="bg-yellow-400 text-white rounded-xl p-1.5 hover:opacity-90 transition shadow-sm">
          <Plus size={18} />
        </button>
      </div>

      <div className="space-y-6">
        {events.map((event) => (
          <div key={event.id} className={`pl-4 border-l-4 ${getTypeColor(event.type)} transition-colors hover:bg-gray-50/50 py-1 rounded-r-lg`}>
            <h4 className="font-bold text-xs lg:text-sm text-foreground font-sora mb-0.5">{event.title}</h4>
            <p className="text-[10px] lg:text-xs text-gray-400 font-bold uppercase tracking-wider">{event.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
