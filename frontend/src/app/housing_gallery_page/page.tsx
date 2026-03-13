import React from "react";
import Link from "next/link";
import { FilterIcon } from "lucide-react";
import NavBar from "@/components/ui/nav_bar/NavBar";

export default function Housing_Gallery_Page() {
  return (
    <div className="h-screen flex flex-col bg-[#FDFCF8] overflow-hidden">

      {/* ================= NAVBAR ================= */}
      <NavBar />

      {/* ================= MAIN GRID ================= */}
      <div className="flex-1 h-full grid h-full grid-cols-2 grid-rows-[auto,1fr] overflow-hidden">

        {/* ================= FILTER BUTTON ================= */}
        <div className="p-1 flex justify-end">
          {/* Only the button is clickable */}
          <Link href="/login">
            <button
              className="flex items-center gap-1 px-3 py-1.5 rounded-full
                   bg-primary-blue-to-secondary-blue text-white text-sm font-medium mr-5"
            >
              <FilterIcon className="w-3 h-3" />
              Filter
            </button>
          </Link>
        </div>

        {/* ================= MAP (spans 2 rows) ================= */}
        <div className="row-span-2 p-6">

          {/* map placeholder */}
          <div className="w-full h-full bg-gray-300 rounded-xl flex items-center justify-center">
            Map
          </div>

        </div>


        {/* ================= HOUSING CARD AREA ================= */}
        <div className="overflow-y-auto p-6 hide-scrollbar">

          <div className="grid grid-cols-2 gap-6">

            {/* housing card placeholders */}
            <div className="h-48 bg-gray-300 rounded-lg"></div>
            <div className="h-48 bg-gray-300 rounded-lg"></div>
            <div className="h-48 bg-gray-300 rounded-lg"></div>
            <div className="h-48 bg-gray-300 rounded-lg"></div>
            <div className="h-48 bg-gray-300 rounded-lg"></div>
            <div className="h-48 bg-gray-300 rounded-lg"></div>
            <div className="h-48 bg-gray-300 rounded-lg"></div>
            <div className="h-48 bg-gray-300 rounded-lg"></div>

          </div>

        </div>

      </div>

    </div>
  );
}