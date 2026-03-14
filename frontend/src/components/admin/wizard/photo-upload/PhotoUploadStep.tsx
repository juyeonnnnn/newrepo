'use client';

import React, { useState, useRef, useEffect } from "react";
import { X, Upload, SquarePlus } from "lucide-react";
import ImageUploadModal from "./ImageUploadModal";
import Image from "next/image";

// --- Types ---
interface RoomGallery {
  type: string;
  images: string[];
}

interface FormData {
  dormImages?: string[];
  roomGalleries?: RoomGallery[];
  rooms?: any[];
}

interface PhotoUploadStepProps {
  formData: FormData;
  onChange: (data: FormData) => void;
  errors: Record<string, string>;
}

const getRoomTypeName = (capacity: number) => {
  if (capacity === 1) return 'Solo';
  if (capacity === 2) return 'Duo';
  if (capacity === 3) return 'Trio';
  if (capacity === 4) return 'Quad';
  return `${capacity} Person`;
};

export default function PhotoUploadStep({ formData, onChange, errors }: PhotoUploadStepProps) {
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [uploadTarget, setUploadTarget] = useState<'dorm' | string>('dorm');
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Sync room galleries with actual room capacities
  useEffect(() => {
    const rooms = formData.rooms || [];
    const capacities = Array.from(new Set(rooms.map((r: any) => Number(r.capacity)))).sort((a: number, b: number) => a - b);
    const neededTypes = (capacities as number[]).map(getRoomTypeName);
    
    const currentGalleries = formData.roomGalleries || [];
    const currentTypes = currentGalleries.map(g => g.type);
    
    const missingTypes = neededTypes.filter(t => !currentTypes.includes(t));
    
    if (missingTypes.length > 0) {
      const newGalleries = [
        ...currentGalleries,
        ...missingTypes.map(type => ({ type, images: [] }))
      ];
      onChange({ ...formData, roomGalleries: newGalleries });
    }
  }, [formData, onChange]);

  // Only render galleries for room types that actually exist in the rooms array
  const activeCapacities = Array.from(new Set((formData.rooms || []).map((r: any) => Number(r.capacity))));
  const activeTypes = (activeCapacities as number[]).map(getRoomTypeName);
  const activeGalleries = (formData.roomGalleries || []).filter(g => activeTypes.includes(g.type));

  const openUpload = (target: string) => {
    setUploadTarget(target);
    setModalOpen(true);
  };

  const handleFileUpload = (files: FileList) => {
    const newImageUrls = Array.from(files).map(f => URL.createObjectURL(f));
    
    if (uploadTarget === 'dorm') {
      const updatedDormImages = [...(formData.dormImages || []), ...newImageUrls];
      onChange({ ...formData, dormImages: updatedDormImages });
    } else {
      const updatedRooms = (formData.roomGalleries || []).map((room: RoomGallery) => 
        room.type === uploadTarget ? { ...room, images: [...room.images, ...newImageUrls] } : room
      );
      onChange({ ...formData, roomGalleries: updatedRooms });
    }
    setModalOpen(false);
  };

  const removeImage = (target: string, url: string) => {
    if (target === 'dorm') {
      const updated = (formData.dormImages || []).filter((u: string) => u !== url);
      onChange({ ...formData, dormImages: updated });
    } else {
      const updated = (formData.roomGalleries || []).map((room: RoomGallery) => 
        room.type === target ? { ...room, images: room.images.filter((u: string) => u !== url) } : room
      );
      onChange({ ...formData, roomGalleries: updated });
    }
  };

  return (
    <div 
      ref={scrollRef} 
      className="flex-1 w-full min-w-0 max-w-full overflow-y-auto overflow-x-hidden px-6 lg:px-12 py-5 lg:py-6 animate-in fade-in duration-500 custom-scrollbar"
    >
      {/* Pictures of Dormitory Section */}
      <section className="mb-12 w-full min-w-0 overflow-hidden">
        <h3 className="text-lg lg:text-xl font-bold text-[#8A4242] font-sora mb-6">Pictures of Dormitory</h3>
        
        <div className="flex w-full overflow-x-auto gap-4 pb-4 custom-scrollbar items-start relative z-10">
              <button 
                type="button"
                onClick={() => openUpload('dorm')}
                className="w-32 h-32 lg:w-40 lg:h-40 border-none bg-gray-50/80 rounded-2xl flex flex-col items-center justify-center gap-2 hover:bg-gray-100 transition group shrink-0 shadow-sm"
              >
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-white rounded-full flex items-center justify-center text-primary-red shadow-sm group-hover:scale-110 transition-transform">
                  <Upload size={20} />
                </div>
                <div className="text-center group-hover:scale-[0.98] transition px-2">
                  <span className="block text-[11px] lg:text-xs font-bold text-gray-700">Add Images</span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest bg-white/60 px-2 py-0.5 rounded-full inline-block mt-1">Dormitory</span>
                </div>
              </button>

              {(formData.dormImages || []).map((url: string, i: number) => (
                 <div key={i} className="w-32 h-32 lg:w-40 lg:h-40 rounded-2xl overflow-hidden shadow-sm relative group shrink-0">
                    <Image 
                      src={url} 
                      alt={`Dorm ${i}`} 
                      fill 
                      className="object-cover"
                      unoptimized 
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                        <button onClick={() => removeImage('dorm', url)} className="bg-red-500 p-2 rounded-full text-white hover:scale-110 transition shadow-lg"><X size={16} /></button>
                    </div>
                 </div>
              ))}
        </div>
      </section>

      {/* Pictures of Rooms Section */}
      <section className="mb-8 w-full min-w-0 overflow-hidden">
        <h3 className="text-lg lg:text-xl font-bold text-[#8A4242] font-sora mb-6">Pictures of Rooms</h3>

        {activeGalleries.length === 0 && (
          <div className="p-10 border-2 border-dashed border-gray-100 rounded-[2rem] text-center bg-gray-50/30">
            <p className="text-sm font-bold text-gray-400 font-sora">No rooms generated yet.</p>
            <p className="text-[11px] text-gray-400 mt-1">Go back to the previous step to add rooms and their capacities.</p>
          </div>
        )}

        <div className="space-y-8 lg:space-y-10">
          {activeGalleries.map((room) => (
            <div key={room.type} className="bg-white rounded-[1.5rem] lg:rounded-[2rem] p-5 lg:p-10 border border-gray-100 transition-all shadow-sm hover:shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 lg:gap-4 mb-8 border-b border-gray-50 pb-6">
                <span className={`${room.type === 'Solo' ? 'bg-[#9AC1D9] text-white shadow-md' : 'bg-[#9AC1D9]/15 text-[#5A9AB5]'} px-4 lg:px-6 py-2 lg:py-2.5 rounded-xl lg:rounded-2xl font-bold font-sora text-xs lg:text-sm tracking-wide shadow-sm uppercase w-fit`}>
                   {room.type} GALLERY
                </span>
                <span className="text-[10px] font-bold text-gray-300 tracking-widest uppercase">
                   {room.images.length} {room.images.length === 1 ? 'Image' : 'Images'}
                </span>
              </div>

              <div className="flex w-full overflow-x-auto gap-4 pb-4 custom-scrollbar items-start">
                     <button 
                       type="button" 
                       onClick={() => openUpload(room.type)}
                       className="w-24 h-24 lg:w-32 lg:h-32 border-none bg-gray-50 rounded-2xl flex flex-col items-center justify-center gap-1 hover:bg-gray-100 transition group shrink-0 shadow-sm"
                     >
                       <div className="w-8 h-8 lg:w-10 lg:h-10 bg-white rounded-full flex items-center justify-center text-primary-red shadow-sm group-hover:scale-110 transition-transform mb-1">
                          <Upload size={14} />
                       </div>
                       <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Upload</span>
                     </button>

                     {room.images.map((url: string, i: number) => (
                        <div key={i} className="w-24 h-24 lg:w-32 lg:h-32 bg-white rounded-2xl overflow-hidden shadow-sm relative group shrink-0">
                           <Image 
                             src={url} 
                             alt={`${room.type} ${i}`} 
                             fill 
                             className="object-cover"
                             unoptimized 
                           />
                           <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                              <button onClick={() => removeImage(room.type, url)} className="text-white bg-red-500 p-2 rounded-full cursor-pointer hover:scale-110 transition shadow-lg"><X size={14} /></button>
                           </div>
                        </div>
                     ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ImageUploadModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        onUpload={handleFileUpload}
        title={uploadTarget === 'dorm' ? "Upload Dormitory Pictures" : `Upload ${uploadTarget} Pictures`}
      />

      {errors.photos && (
         <div className="mt-8 bg-red-50 p-5 rounded-[2rem] border border-red-100 flex items-center gap-3">
            <p className="text-[13px] text-red-600 font-bold font-sora">{errors.photos}</p>
         </div>
      )}
    </div>
  );
}