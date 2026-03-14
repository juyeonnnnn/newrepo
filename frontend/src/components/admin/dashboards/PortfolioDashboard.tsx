'use client';

import { useEffect, useState } from "react";
import { Search, Users, Activity } from "lucide-react";
import { useProperty } from "@/context/PropertyContext";
import CalendarWidget from "@/components/admin/CalendarWidget";
import BillsDueWidget from "@/components/admin/BillsDueWidget";
import ApplicantItem from "@/components/admin/ApplicantItem";
import { 
  getRecentApplicants, 
  Applicant
} from "@/services/adminService";

export default function PortfolioDashboard() {
  const [applicants, setApplicants] = useState<Applicant[]>([]);

  const [formattedDate, setFormattedDate] = useState("");

  useEffect(() => {
    getRecentApplicants().then(setApplicants);
    // Wrap in timeout to avoid sync setState in effect lint error
    setTimeout(() => {
      setFormattedDate(new Date().toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }));
    }, 0);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row font-poppins w-full min-h-screen bg-transparent">
      
      {/* Main Dashboard Content */}
      <div className="flex-1 p-6 lg:p-10 relative z-10 w-full overflow-x-hidden">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div className="animate-in fade-in slide-in-from-top-4 duration-500">
            <h2 className="text-3xl lg:text-3xl font-bold font-sora text-[#171717]">Welcome, Admin!</h2>
            <p className="text-primary-red font-bold text-lg lg:text-xl mt-1 tracking-wider uppercase font-sora">Properties Overview</p>
          </div>
          
          <div className="relative w-full md:w-96 animate-in fade-in slide-in-from-top-4 duration-500 delay-75">
            <input 
              type="text" 
              placeholder="Search everything..." 
              className="w-full bg-white rounded-full py-4 px-6 shadow-sm border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-red/20 transition-all font-medium font-poppins text-sm lg:text-base placeholder:text-gray-300"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-NestUP-green text-white p-2 rounded-full hover:opacity-90 transition shadow-sm">
              <Search size={22} />
            </button>
          </div>
        </div>

        {/* Stats Row - Hover Effects & Consistency */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 animate-in fade-in slide-in-from-top-4 duration-500 delay-150">
          
          {/* Total Occupancy Card */}
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-50 flex items-center gap-6 flex-1 min-h-[160px] hover:shadow-xl hover:scale-[1.02] transition-all cursor-default">
            <div className="relative w-24 h-24 shrink-0">
               <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="40" stroke="#F4F1EA" strokeWidth="12" fill="transparent" />
                  <circle cx="50" cy="50" r="40" stroke="#7D9D74" strokeWidth="12" fill="transparent" strokeDasharray="251.2" strokeDashoffset="45.2" strokeLinecap="round" />
               </svg>
               <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-bold text-[#171717] font-sora">82%</span>
               </div>
            </div>
            <div className="flex-1">
               <h4 className="text-base font-bold text-[#171717] font-sora mb-0.5">Total Occupancy</h4>
               <p className="text-[9px] font-bold text-gray-300 uppercase tracking-widest mb-3">Portfolio Level</p>
               <div className="space-y-1.5">
                  <p className="text-xs font-bold text-gray-600 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-NestUP-green" />
                    <span className="text-primary-red">542</span> occupied
                  </p>
                  <p className="text-xs font-bold text-gray-600 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F3F4F6]" />
                    <span className="text-primary-red">120</span> available
                  </p>
               </div>
            </div>
          </div>

          {/* Pending Applicants Approval Card */}
          <div className="bg-primary-red text-white rounded-[2rem] p-6 shadow-lg flex items-center justify-between flex-1 min-h-[160px] relative overflow-hidden group hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer">
            <div className="flex flex-col z-10">
               <h2 className="text-4xl lg:text-5xl font-bold font-sora">10</h2>
               <p className="text-sm lg:text-base font-bold mt-1 leading-tight max-w-[150px] font-sora opacity-90">
                Applicants Approval
               </p>
               <button className="mt-4 bg-white/10 backdrop-blur-md border border-white/20 text-white px-5 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-primary-red transition-all w-fit active:scale-95">
                  View all
               </button>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
               <Users size={120} strokeWidth={1} />
            </div>
          </div>

        </div>

        {/* Applicants for Review Section */}
        <section className="mb-12 animate-in fade-in slide-in-from-top-4 duration-500 delay-300">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h3 className="text-2xl font-bold font-sora text-[#171717]">Applicants for Review</h3>
            <button className="text-primary-red font-bold text-sm underline underline-offset-4 hover:opacity-80 transition font-poppins px-2 whitespace-nowrap shrink-0">See more</button>
          </div>
          <div className="space-y-1">
            {applicants.map(applicant => (
              <ApplicantItem key={applicant.id} applicant={applicant} />
            ))}
          </div>
        </section>

        {/* Portfolio Trends (Smaller) */}
        <section className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-50 mb-12 animate-in slide-in-from-bottom-6 duration-700 delay-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-8">
               <h3 className="text-lg font-bold font-sora text-[#171717]">Occupancy Trend</h3>
               <div className="flex items-center gap-2">
                  <Activity size={16} className="text-NestUP-green" />
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Live Portfolio Stats</span>
               </div>
            </div>
            
            <div className="h-32 w-full relative">
               <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
                  {[0, 25, 50, 75, 100].map(y => (
                     <line key={y} x1="0" y1={`${100-y}%`} x2="100%" y2={`${100-y}%`} stroke="#F4F1EA" strokeWidth="1" strokeDasharray="4 4" />
                  ))}
                  <path 
                     d="M 0 80 Q 25 30, 50 50 T 100 10" 
                     fill="none" 
                     stroke="var(--primary-red)" 
                     strokeWidth="3" 
                     strokeLinecap="round" 
                  />
                  <circle cx="100%" cy="10%" r="5" fill="var(--primary-red)" />
               </svg>
            </div>
        </section>

      </div>

      {/* Right Sidebar Panel */}
      <div className="w-full lg:w-[400px] bg-[#F4F1EA] border-l border-gray-100 relative z-20 shrink-0">
        <div className="p-8 lg:p-10 lg:sticky lg:top-0">
          <div className="mb-8">
            <h2 className="text-xl font-bold text-[#171717] font-sora h-7">
              {formattedDate}
            </h2>
            <div className="h-1 w-12 bg-primary-red/10 rounded-full mt-3" />
          </div>

          <CalendarWidget />
          
          <div className="mt-10">
            <BillsDueWidget />
          </div>
        </div>
      </div>

    </div>
  );
}
