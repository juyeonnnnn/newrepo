'use client';

import { MapPin, ChevronDown } from "lucide-react";

interface DormDetailsStepProps {
  formData: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  errors: Record<string, string>;
  onPinLocation: () => void;
}

export default function DormDetailsStep({ formData, onChange, errors, onPinLocation }: DormDetailsStepProps) {
  return (
    <div className="flex-1 flex flex-col px-8 py-5 lg:px-12 lg:py-6 animate-in fade-in duration-500 overflow-hidden">
      <h3 className="text-lg lg:text-xl font-bold text-[#8A4242] font-sora mb-5 shrink-0">Dorm Details</h3>

      {/* Two-column grid that stretches to fill available space */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 flex-1 min-h-0">
        
        {/* Left Column */}
        <div className="flex flex-col gap-3">
          {/* Dormitory Name */}
          <div className="space-y-1.5">
            <label className="block text-sm font-bold text-foreground font-sora">
              Dormitory Name <span className="text-primary-red">*</span>
            </label>
            <input 
              type="text"
              name="name"
              value={formData.name}
              onChange={onChange}
              placeholder="Casa Del Mar"
              required
              className={`w-full bg-[#F4F1EA] border rounded-xl py-2.5 px-4 focus:outline-none focus:ring-2 focus:ring-primary-red/20 transition-all font-medium text-sm placeholder:text-gray-400/50 ${errors.name ? 'border-red-400 bg-red-50' : 'border-gray-100'}`}
            />
            {errors.name && <p className="text-xs text-red-500 font-medium">{errors.name}</p>}
          </div>

          {/* Dorm Description */}
          <div className="flex-1 flex flex-col space-y-1.5">
            <label className="block text-sm font-bold text-foreground font-sora shrink-0">
              Dorm Description <span className="text-primary-red">*</span>
            </label>
            <textarea 
              name="description"
              value={formData.description}
              onChange={onChange}
              placeholder="All girls dormitory"
              required
              className={`flex-1 w-full bg-[#F4F1EA] border rounded-xl py-2.5 px-4 focus:outline-none focus:ring-2 focus:ring-primary-red/20 transition-all font-medium text-sm placeholder:text-gray-400/50 resize-none ${errors.description ? 'border-red-400 bg-red-50' : 'border-gray-100'}`}
            />
            {errors.description && <p className="text-xs text-red-500 font-medium">{errors.description}</p>}
          </div>

          {/* Status & Gender dropdowns */}
          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-foreground font-sora">
                Status <span className="text-primary-red">*</span>
              </label>
              <div className="relative">
                <select 
                  name="status"
                  value={formData.status}
                  onChange={onChange}
                  required
                  className={`w-full bg-[#F4F1EA] border rounded-xl py-2.5 px-4 appearance-none focus:outline-none focus:ring-2 focus:ring-primary-red/20 transition-all font-medium text-sm ${errors.status ? 'border-red-400 bg-red-50' : 'border-gray-100'}`}
                >
                  <option value="">Select Status</option>
                  <option value="Active">Active</option>
                  <option value="Under Renovation">Under Renovation</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>
              {errors.status && <p className="text-xs text-red-500 font-medium">{errors.status}</p>}
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-bold text-foreground font-sora">
                Gender <span className="text-primary-red">*</span>
              </label>
              <div className="relative">
                <select 
                  name="gender"
                  value={formData.gender}
                  onChange={onChange}
                  required
                  className={`w-full bg-[#F4F1EA] border rounded-xl py-2.5 px-4 appearance-none focus:outline-none focus:ring-2 focus:ring-primary-red/20 transition-all font-medium text-sm ${errors.gender ? 'border-red-400 bg-red-50' : 'border-gray-100'}`}
                >
                  <option value="">Female / Male / Coed</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Coed">Coed</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>
              {errors.gender && <p className="text-xs text-red-500 font-medium">{errors.gender}</p>}
            </div>
          </div>
        </div>

        {/* Right Column — Location input top, map fills remaining height */}
        <div className="flex flex-col gap-3 min-h-0">
          {/* Location text input */}
          <div className="space-y-1.5 shrink-0">
            <label className="block text-sm font-bold text-foreground font-sora">
              Location <span className="text-primary-red">*</span>
            </label>
            <input 
              type="text"
              name="location"
              value={formData.location}
              onChange={onChange}
              placeholder="UPLB"
              required
              className={`w-full bg-[#F4F1EA] border rounded-xl py-2.5 px-4 focus:outline-none focus:ring-2 focus:ring-primary-red/20 transition-all font-medium text-sm placeholder:text-gray-400/50 ${errors.location ? 'border-red-400 bg-red-50' : 'border-gray-100'}`}
            />
            {errors.location && <p className="text-xs text-red-500 font-medium">{errors.location}</p>}
          </div>

          {/* Map fills the rest */}
          <div className="flex-1 flex flex-col space-y-1.5 min-h-0">
            <label className="block text-sm font-bold text-foreground font-sora shrink-0">
              Pinned Location <span className="text-primary-red">*</span>
            </label>
            <div
              onClick={onPinLocation}
              className={`flex-1 bg-[#E8F0E5] rounded-2xl border-2 overflow-hidden relative cursor-crosshair transition-all ${errors.pinnedLocation ? 'border-red-400' : formData.isPinned ? 'border-NestUP-green' : 'border-[#D1D9D0]'}`}
            >
              {/* Mock grid map background */}
              <div className="absolute inset-0">
                <div className="absolute inset-0 bg-[radial-gradient(#C6D4C3_1px,transparent_1px)] [background-size:20px_20px] opacity-70" />
              </div>
              {/* Map Marker Pin */}
              <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all ${formData.isPinned ? 'text-NestUP-green' : 'text-primary-red '}`}>
                 <MapPin size={28} fill="currentColor" stroke="white" strokeWidth={1} />
              </div>
              {/* Pin status hint */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/80 px-3 py-1 rounded-full text-[10px] font-bold text-gray-500 backdrop-blur-sm whitespace-nowrap">
                {formData.isPinned ? '✓ Location pinned' : 'Click to pin location'}
              </div>
            </div>
            {errors.pinnedLocation && <p className="text-xs text-red-500 font-medium">{errors.pinnedLocation}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
