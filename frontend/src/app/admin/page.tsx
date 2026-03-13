'use client';

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import StatCard from "@/components/admin/StatCard";
import ApplicantItem from "@/components/admin/ApplicantItem";
import MaintenanceItem from "@/components/admin/MaintenanceItem";
import CalendarWidget from "@/components/admin/CalendarWidget";
import ScheduleWidget from "@/components/admin/ScheduleWidget";
import { 
  getDashboardStats, 
  getRecentApplicants, 
  getMaintenanceTasks, 
  getTodaySchedule,
  StatData,
  Applicant,
  MaintenanceTask,
  ScheduleEvent
} from "@/services/adminService";

export default function ManagerDashboard() {
  const [stats, setStats] = useState<StatData[]>([]);
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [tasks, setTasks] = useState<MaintenanceTask[]>([]);
  const [schedule, setSchedule] = useState<ScheduleEvent[]>([]);

  useEffect(() => {
    // Load mock data
    getDashboardStats().then(setStats);
    getRecentApplicants().then(setApplicants);
    getMaintenanceTasks().then(setTasks);
    getTodaySchedule().then(setSchedule);
  }, []);

  const today = new Date();
  const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const formattedDate = today.toLocaleDateString('en-US', options);

  return (
    <div className="flex flex-col lg:flex-row font-poppins w-full min-h-screen">
      
      {/* Main Dashboard Content */}
      <div className="flex-1 p-6 lg:p-10 relative z-10 w-full overflow-x-hidden">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div className="animate-in fade-in slide-in-from-top-4 duration-500">
            <h2 className="text-3xl lg:text-2xl font-bold font-sora text-foreground">Welcome, Manager!</h2>
            <p className="text-primary-red font-bold text-lg lg:text-xl mt-1 tracking-wider uppercase font-sora">Apple Place</p>
          </div>
          
          <div className="relative w-full md:w-96 animate-in fade-in slide-in-from-top-4 duration-500 delay-75">
            <input 
              type="text" 
              placeholder="Search anything..." 
              className="w-full bg-white rounded-full py-4 px-6 shadow-sm border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-red/20 transition-all font-medium font-poppins text-sm lg:text-base placeholder:text-gray-300"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-NestUP-green text-white p-2 rounded-full hover:opacity-90 transition shadow-sm">
              <Search size={22} />
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 animate-in fade-in slide-in-from-top-4 duration-500 delay-150">
          {stats.map((stat, i) => (
            <StatCard key={i} stat={stat} />
          ))}
        </div>

        {/* Applicants for ReviewSection */}
        <section className="mb-12 animate-in fade-in slide-in-from-top-4 duration-500 delay-300">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h3 className="text-2xl lg:text-2xl font-bold font-sora text-foreground">Applicants for Review</h3>
            <button className="text-primary-red font-bold text-sm lg:text-base underline underline-offset-4 hover:opacity-80 transition font-poppins px-2 whitespace-nowrap shrink-0">See more</button>
          </div>
          <div className="space-y-1">
            {applicants.map(applicant => (
              <ApplicantItem key={applicant.id} applicant={applicant} />
            ))}
          </div>
        </section>

        {/* Scheduled Maintenance Section */}
        <section className="animate-in fade-in slide-in-from-top-4 duration-500 delay-500">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h3 className="text-2xl lg:text-2xl font-bold font-sora text-foreground">Scheduled Maintenance</h3>
            <button className="text-primary-red font-bold text-sm lg:text-base underline underline-offset-4 hover:opacity-80 transition font-poppins px-2 whitespace-nowrap shrink-0">See more</button>
          </div>
          <div className="space-y-1">
            {tasks.map(task => (
              <MaintenanceItem key={task.id} task={task} />
            ))}
          </div>
        </section>
      </div>

      {/* Right Sidebar Panel */}
      <div className="w-full lg:w-[400px] bg-[#F4F1EA] border-l border-gray-100 relative z-20 shrink-0">
        {/* Removed sticky scrolling and hidden overflow to prevent clipping like in the screenshot */}
        <div className="p-8 lg:p-10">
          <div className="mb-8">
            <h2 className="text-xl font-bold text-foreground mb-2 font-sora">{formattedDate}</h2>
          </div>

          <CalendarWidget />
          
          <div className="mt-8">
            <ScheduleWidget events={schedule} />
          </div>
        </div>
      </div>

    </div>
  );
}
