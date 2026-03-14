'use client';

import React, { useState, useCallback } from "react";
import { Trash2, FileSpreadsheet } from "lucide-react";
import { Room } from "./types";
import RoomRow from "./RoomRow";
import ClearAllModal from "./ClearAllModal";

interface BulkRoomReviewTableProps {
  rooms: Room[];
  updateRooms: (rooms: Room[]) => void;
  isEdit?: boolean;
}

export default function BulkRoomReviewTable({ rooms, updateRooms, isEdit = false }: BulkRoomReviewTableProps) {
  const [showClearModal, setShowClearModal] = useState(false);

  const removeRoom = useCallback((id: string) => {
    updateRooms(rooms.filter(r => r.id !== id));
  }, [rooms, updateRooms]);

  const handleInlineEdit = useCallback((id: string, field: keyof Room, value: any) => {
    updateRooms(rooms.map(r => r.id === id ? { ...r, [field]: value } : r));
  }, [rooms, updateRooms]);

  const handleClearAll = () => {
    updateRooms([]);
    setShowClearModal(false);
  };

  return (
    <div className={`w-full lg:w-2/3 flex-col min-w-0 relative lg:h-full ${rooms.length === 0 ? 'hidden lg:flex' : 'flex'}`}>
       {/* Custom Confirmation Modal */}
       <ClearAllModal 
         isOpen={showClearModal}
         onClose={() => setShowClearModal(false)}
         onConfirm={handleClearAll}
         roomCount={rooms.length}
       />

       <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 flex-1 flex flex-col overflow-hidden h-auto min-h-[400px] lg:h-full max-h-[500px] lg:max-h-none">
           <div className="bg-[#8A4242] text-white p-5 lg:px-8 lg:py-7 rounded-t-[2rem] shrink-0">
              <h4 className="font-bold font-sora text-xs lg:text-sm tracking-widest uppercase opacity-90">Review and Edit Rooms</h4>
           </div>

           <div className="flex-1 overflow-auto custom-scrollbar p-0 bg-white relative">
              {rooms.length === 0 ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-300 opacity-60 bg-gray-50/30 p-10">
                   <FileSpreadsheet size={64} className="mb-6 text-gray-300 drop-shadow-sm" />
                   <p className="font-sora font-bold text-gray-400 text-lg">No rooms generated yet</p>
                   <p className="text-sm font-medium mt-2">Use the generator on the left to instantly add bulk rooms.</p>
                </div>
              ) : (
                <div className="min-w-full overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-100 text-[10px] uppercase tracking-widest text-gray-500 bg-gray-50 sticky top-0 z-10">
                        <th className="py-4 px-4 font-bold w-full min-w-[120px]">Room Name</th>
                        <th className="py-4 px-2 font-bold w-24">Price (₱)</th>
                        <th className="py-4 px-2 font-bold whitespace-nowrap text-center">Capacity</th>
                        <th className="py-4 px-2 font-bold whitespace-nowrap">Status</th>
                        <th className="py-4 px-4 font-bold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rooms.map((room) => (
                        <RoomRow 
                          key={room.id} 
                          room={room} 
                          onEdit={handleInlineEdit} 
                          onRemove={removeRoom} 
                          isEdit={isEdit}
                        />
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
           </div>
           
           {rooms.length > 0 && (
             <div className="bg-gray-50 p-4 px-5 lg:px-6 border-t border-gray-100 flex items-center justify-between shrink-0">
                <button 
                  onClick={() => setShowClearModal(true)}
                  className="text-[10px] font-bold text-red-400 hover:text-red-500 tracking-widest uppercase transition-colors flex items-center gap-1.5"
                >
                   <Trash2 size={12} />
                   Clear All
                </button>
                <div className="flex items-center gap-2 lg:gap-3">
                  <span className="hidden sm:inline text-[10px] font-bold text-gray-400 tracking-widest uppercase italic">Total Generated</span>
                  <span className="bg-[#8A4242]/10 text-[#8A4242] py-1.5 px-3 lg:px-4 rounded-full font-bold text-xs lg:text-sm tracking-wide shadow-sm border border-[#8A4242]/10">
                     {rooms.length} {rooms.length === 1 ? 'Room' : 'Rooms'}
                  </span>
                </div>
             </div>
           )}
       </div>
    </div>
  );
}
