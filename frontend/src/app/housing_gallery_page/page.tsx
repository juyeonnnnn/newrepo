"use client";

import React from "react";
import Link from "next/link";
import { FilterIcon, MapPin } from "lucide-react";
import NavBar from "@/components/ui/nav_bar/NavBar";
import HousingCard from "@/components/ui/housing_cards/HousingCard";
import Filter from "@/components/ui/filter_modal/Filter";
import { sampleDorms } from "@/lib/sample_dorm";
import backgroundImg from "@/assets/housing_gallery/bg-image.png";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"; // npm install react-leaflet leaflet
import L from "leaflet"; // npm install --save-dev @types/leaflet
import "leaflet/dist/leaflet.css";

// custom function to create a Lucide MapPin icon with price label
const createLucidePin = (price: number) =>
  L.divIcon({
    html: `
      <div class="flex flex-col items-center">
        <!-- Filled MapPin SVG -->
        <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10 text-red-600" viewBox="0 0 24 24" fill="currentColor" stroke="none">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zM12 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/>
        </svg>
        <span class="text-xs font-bold text-black -mt-2">₱${price}</span>
      </div>
    `,
    className: "",
    iconSize: [50, 50],
    iconAnchor: [25, 50],
    popupAnchor: [0, -50],
  });

export default function Housing_Gallery_Page() {

  const [showFilter, setShowFilter] = React.useState(false); // filter modal state

  return (
    <div className="h-screen flex flex-col overflow-hidden">

      {/* NAVBAR */}
      <NavBar />

      {/* MAIN GRID */}
      <div
        className="flex-1 h-full grid grid-cols-2 grid-rows-[auto,1fr] overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImg.src})` }}
      >

        {/* FILTER BUTTON */}
        <div className="p-1 flex justify-end">
          <button
            onClick={() => setShowFilter(true)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-primary-blue-to-secondary-blue text-white text-sm font-medium mr-5"
          >
            <FilterIcon className="w-3 h-3" />
            Filter
          </button>
        </div>

        {/* MAP */}
        <div className="row-span-2 p-6">
          <MapContainer
            center={[14.1678, 121.2413]}
            zoom={17}
            scrollWheelZoom={true}
            className="w-full h-full rounded-xl"
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />

            {sampleDorms
              .filter((dorm) => dorm.latitude !== undefined && dorm.longitude !== undefined)
              .map((dorm) => (
                <Marker
                  key={dorm.id}
                  position={[dorm.latitude!, dorm.longitude!]}
                  icon={createLucidePin(dorm.price)}
                >
                  <Popup>
                    <div className="flex flex-col gap-1">
                      <span><b>Name:</b> {dorm.name}</span>
                      <span><b>Type:</b> {dorm.type}</span>
                      <span><b>Components:</b> {dorm.components}</span>
                      <span><b>Price:</b> ₱{dorm.price}</span>
                      <span><b>Ratings:</b> {dorm.ratings}</span>
                      <span><b>Latitude:</b> {dorm.latitude}</span>
                      <span><b>Longitude:</b> {dorm.longitude}</span>
                    </div>
                  </Popup>
                </Marker>
              ))}
          </MapContainer>
        </div>

        {/* HOUSING CARDS */}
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
      <Filter
        open={showFilter}
        onClose={() => setShowFilter(false)}
      />
    </div>
  );
}