'use client';

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CalendarWidget() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysLabels = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  
  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  return (
    <div className="bg-white rounded-3xl p-6 lg:p-7 shadow-sm mb-6 font-poppins">
      <div className="flex items-center justify-between mb-6">
        <button onClick={prevMonth} className="text-gray-400 hover:text-primary-red transition p-1">
          <ChevronLeft size={20} />
        </button>
        <div className="flex gap-4 font-sora">
           <span className="font-bold text-sm lg:text-base">{monthNames[month]}</span>
           <span className="font-bold text-sm lg:text-base">{year}</span>
        </div>
        <button onClick={nextMonth} className="text-gray-400 hover:text-primary-red transition p-1">
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-y-3 lg:gap-y-5 text-center">
        {daysLabels.map(d => (
          <span key={d} className="text-[10px] lg:text-xs font-bold text-gray-400 uppercase tracking-widest">{d}</span>
        ))}
        
        {/* Fill empty spaces before first day */}
        {[...Array(firstDayOfMonth)].map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {/* Real Days */}
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const isToday = isCurrentMonth && today.getDate() === day;
          
          return (
            <div key={i} className="flex justify-center">
              <span className={`w-7 h-7 lg:w-9 lg:h-9 flex items-center justify-center text-[11px] lg:text-xs font-bold rounded-xl cursor-pointer transition
                ${isToday ? 'bg-primary-red text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}
              `}>
                {day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
