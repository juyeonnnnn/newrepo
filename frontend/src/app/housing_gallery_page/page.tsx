import React from "react";
import Link from "next/link";
import { FilterIcon } from "lucide-react";
import NavBar from "@/components/ui/nav_bar/NavBar";
import HousingCard from "@/components/ui/housing_cards/HousingCard";
import { sampleDorms } from "@/lib/sample_dorm";
import backgroundImg from "@/assets/housing_gallery/bg-image.png";

export default function Housing_Gallery_Page() {
  return (
    <div className="h-screen flex flex-col overflow-hidden">

      {/* ================= NAVBAR ================= */}
      <NavBar />

      {/* ================= MAIN GRID ================= */}
      <div
        className="flex-1 h-full grid grid-cols-2 grid-rows-[auto,1fr] overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImg.src})` }}
      >

        {/* ================= FILTER BUTTON ================= */}
        <div className="p-1 flex justify-end">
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

        {/* ================= MAP ================= */}
        <div className="row-span-2 p-6">
          <div className="w-full h-full bg-gray-300 rounded-xl flex items-center justify-center">
            Map
          </div>
        </div>

        {/* ================= HOUSING AREA ================= */}
        <div className="overflow-y-auto p-6 hide-scrollbar">
          <div className="grid grid-cols-2 gap-6">
            {sampleDorms.map((dorm, index) => (
              <HousingCard
                key={index}
                id={index}
                name={dorm.name}
                type={dorm.type}
                components={dorm.components}
                price={dorm.price}
                ratings={dorm.ratings}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}