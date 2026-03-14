'use client';

import React from "react";
import { AlertCircle } from "lucide-react";
import BulkRoomInputArea from "./BulkRoomInputArea";
import BulkRoomReviewTable from "./BulkRoomReviewTable";
import { Room } from "./types";

interface BulkRoomStepProps {
  formData: any;
  onChange: (data: any) => void;
  errors: Record<string, string>;
  isEdit?: boolean;
}

export default function BulkRoomStep({ formData, onChange, errors, isEdit = false }: BulkRoomStepProps) {
  const rooms: Room[] = formData.rooms || [];

  const updateRooms = (newRooms: Room[]) => {
    onChange({ ...formData, rooms: newRooms });
  };

  const handleGenerate = (newRooms: Room[]) => {
    updateRooms([...rooms, ...newRooms]);
  };

  return (
    <div className="flex-1 w-full overflow-y-auto px-4 sm:px-6 lg:px-12 py-5 lg:py-6 animate-in fade-in duration-500 custom-scrollbar relative">
      <h3 className="text-lg lg:text-xl font-bold text-[#8A4242] font-sora mb-5 shrink-0">Bulk Room Generator</h3>
      
      <div className="flex flex-col lg:flex-row gap-8 w-full max-w-full lg:h-full lg:min-h-[500px]">
        
        {/* Left Side: Input Logic */}
        <BulkRoomInputArea 
          onGenerate={handleGenerate} 
          existingRoomNames={rooms.map(r => r.name)}
        />

        {/* Right Side: Review Table */}
        <BulkRoomReviewTable rooms={rooms} updateRooms={updateRooms} isEdit={isEdit} />

      </div>

      {errors.rooms && (
         <div className="mt-6 bg-red-50 p-4 rounded-2xl border border-red-100 flex items-center gap-3 absolute bottom-6 left-6 lg:left-12 right-6 lg:right-12 z-20 animate-in slide-in-from-bottom-2">
            <AlertCircle size={18} className="text-red-500" />
            <p className="text-sm text-red-600 font-bold">{errors.rooms}</p>
         </div>
      )}
    </div>
  );
}
