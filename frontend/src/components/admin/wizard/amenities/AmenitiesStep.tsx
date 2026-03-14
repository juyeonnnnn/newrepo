'use client';

import { useState } from "react";
import { Search, Check } from "lucide-react";

const AMENITY_GROUPS = [
  {
    label: "Amenities",
    key: "amenities",
    items: ["WiFi", "Air Conditioning", "CCTV & 24/7 Security", "Parking", "Private Bathroom", "Study Lounge", "Kitchen", "Laundry Area", "Cleaning Services", "Common Area"],
  },
  {
    label: "Rules & Policies",
    key: "rules",
    items: ["Accepting Transient Stayers", "Pet-Friendly", "Curfew", "Visitors Allowed", "Overnight Guests", "Quiet Hours", "No Smoking", "No Cooking"],
  },
  {
    label: "Near Landmarks",
    key: "landmarks",
    items: ["Hospital", "University", "Supermarket", "Mall", "Convenience Store", "Gym", "Inside Campus", "Pharmacy", "Terminal", "Bank", "Fast Food or Eatery"],
  },
];

interface AmenitiesStepProps {
  formData: any;
  onToggle: (group: string, item: string) => void;
  errors: Record<string, string>;
}

export default function AmenitiesStep({ formData, onToggle, errors }: AmenitiesStepProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const isSelected = (group: string, item: string) =>
    (formData[group] ?? []).includes(item);

  const toggleAll = (group: string, items: string[]) => {
    const current: string[] = formData[group] ?? [];
    const allSelected = items.every(i => current.includes(i));
    items.forEach(item => {
      if (allSelected) {
        // deselect all
        if (current.includes(item)) onToggle(group, item);
      } else {
        // select all
        if (!current.includes(item)) onToggle(group, item);
      }
    });
  };

  return (
    <div className="flex-1 flex flex-col px-8 py-5 lg:px-12 lg:py-6 animate-in fade-in duration-500 overflow-hidden">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 shrink-0">
        <h3 className="text-lg lg:text-xl font-bold text-[#8A4242] font-sora">Choose Amenities</h3>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search amenities..."
            className="w-full bg-[#F4F1EA] border border-gray-100 rounded-xl py-2 px-4 pr-9 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-primary-red/20 transition-all placeholder:text-gray-400/60"
          />
          <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Groups — scrollable when overflow */}
      <div className="flex-1 overflow-y-auto space-y-6 pr-1 custom-scrollbar">
        {AMENITY_GROUPS.map(group => {
          const filtered = group.items.filter(item =>
            item.toLowerCase().includes(searchQuery.toLowerCase())
          );
          if (filtered.length === 0) return null;

          const allSelected = filtered.every(i => isSelected(group.key, i));
          const selectedCount = filtered.filter(i => isSelected(group.key, i)).length;

          return (
            <div key={group.key}>
              {/* Group header */}
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-foreground font-sora">{group.label}</span>
                  {selectedCount > 0 && (
                    <span className="text-[10px] bg-[#9AC1D9]/15 text-[#5A9AB5] font-bold px-2 py-0.5 rounded-full">
                      {selectedCount} selected
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => toggleAll(group.key, filtered)}
                  className="text-[10px] font-bold text-gray-400 hover:text-primary-red transition underline underline-offset-2 font-poppins"
                >
                  {allSelected ? "Deselect All" : "Select All"}
                </button>
              </div>

              {/* Chips */}
              <div className="flex flex-wrap gap-2">
                {filtered.map(item => {
                  const sel = isSelected(group.key, item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => onToggle(group.key, item)}
                      className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border focus:outline-none ${
                        sel
                          ? "bg-[#9AC1D9] text-white border-[#9AC1D9] shadow-sm scale-[1.03]"
                          : "bg-white text-gray-600 border-gray-200 hover:border-[#9AC1D9] hover:text-[#5A9AB5]"
                      }`}
                    >
                      {sel && <Check size={11} strokeWidth={3} />}
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {errors.amenities && (
        <p className="mt-2 text-xs text-red-500 font-medium shrink-0">{errors.amenities}</p>
      )}
    </div>
  );
}
