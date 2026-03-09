import React from "react";
import HousingCard from "@/components/ui/housing_cards/HousingCard";

export default function Housing_Gallery_Page() {
  return (
    <div className="bg-gray-200 min-h-screen">
      <div className="h-20 bg-gray-500"></div>
      <div className="bg-gray-300 px-8 py-3 flex items-center gap-4">

        <select className="bg-black text-white px-3 py-1 rounded">
          <option>Location</option>
        </select>

        <select className="bg-black text-white px-3 py-1 rounded">
          <option>Price</option>
        </select>

        <button className="bg-gray-600 text-white px-4 py-1 rounded">
          Filters
        </button>
      </div>
      <div className="px-8 py-6 grid grid-cols-2 gap-8">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="h-4 bg-black w-48"></div>
            <span className="text-sm text-gray-700">Sort by</span>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <HousingCard />
            <HousingCard />
            <HousingCard />
            <HousingCard />
          </div>

        </div>
        <div className="bg-gray-300 rounded-3xl border-2 border-gray-500 h-125 flex items-center justify-center">

          <div className="text-gray-600 text-lg">
            Map Placeholder
          </div>

        </div>

      </div>

    </div>
  );
}