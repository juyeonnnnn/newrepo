"use client";

import React, { useState } from "react";

type FilterProps = {
    open: boolean;
    onClose: () => void;
};

export default function Filter({ open, onClose }: FilterProps) {

    const amenitiesList = [
        "Wifi",
        "Air Conditioning",
        "CCTV & 24/7 Security",
        "Parking",
        "Study Lounge",
        "Kitchen",
        "Laundry Area",
        "Cleaning Services",
        "Common Area",
        "Private Bathroom",
    ];

    const [selectedRoomType, setSelectedRoomType] = useState("Any type");
    const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
    const [rooms, setRooms] = useState<number | "Any">("Any");
    const [beds, setBeds] = useState<number | "Any">("Any");
    const [bathrooms, setBathrooms] = useState<number | "Any">("Any");

    const toggleAmenity = (amenity: string) => {
        if (selectedAmenities.includes(amenity)) {
            setSelectedAmenities(selectedAmenities.filter((a) => a !== amenity));
        } else {
            setSelectedAmenities([...selectedAmenities, amenity]);
        }
    };

    const increment = (setter: React.Dispatch<React.SetStateAction<number | "Any">>) => {
        setter((prev) => (prev === "Any" ? 1 : prev + 1));
    };

    const decrement = (setter: React.Dispatch<React.SetStateAction<number | "Any">>) => {
        setter((prev) => (prev === "Any" || prev === 1 ? "Any" : prev - 1));
    };

    return (
        <div
            className={`fixed inset-0 flex items-center justify-center transition-all duration-300 ${open ? "opacity-100 visible" : "opacity-0 invisible"
                } z-[9999]`}
        >

            {/* BACKDROP */}
            <div
                onClick={onClose}
                className="absolute inset-0 bg-black/30 backdrop-blur-lg transition-all duration-200"
            />

            {/* MODAL */}
            <div
                className={`relative bg-white w-[420px] max-h-[80vh] rounded-3xl shadow-xl overflow-hidden transform transition-all duration-300 ${open ? "scale-100 translate-y-0" : "scale-95 translate-y-8"
                    }`}
            >

                {/* HEADER */}
                <div className="bg-primary-red text-white font-semibold text-center py-3 relative">
                    Filters
                    <button
                        onClick={onClose}
                        className="absolute right-4 top-2 text-lg"
                    >
                        ✕
                    </button>
                </div>

                {/* CONTENT */}
                <div className="p-5 space-y-4 bg-[#FDFCF8] overflow-y-auto">

                    {/* ROOM TYPE */}
                    <div>
                        <p className="font-semibold mb-2 text-black">Room type</p>

                        <div className="flex gap-2 bg-[#F4F1EA] p-1 rounded-xl text-black">

                            {["Any type", "Solo", "Shared"].map((type) => (
                                <button
                                    key={type}
                                    onClick={() => setSelectedRoomType(type)}
                                    className={`flex-1 py-1.5 rounded-lg text-sm transition ${selectedRoomType === type
                                        ? "border-2 border-black bg-[#F4F1EA]"
                                        : ""
                                        }`}
                                >
                                    {type}
                                </button>
                            ))}

                        </div>
                    </div>

                    <hr />

                    {/* PRICE RANGE */}
                    <div>
                        <p className="font-semibold mb-2 text-black">Price range</p>

                        <input type="range" className="w-full" />

                        <div className="flex justify-between text-xs mt-2 text-black">
                            <span className="bg-white px-2 py-0.5 rounded-full shadow">
                                ₱2,500
                            </span>
                            <span className="bg-white px-2 py-0.5 rounded-full shadow">
                                ₱20,500
                            </span>
                        </div>
                    </div>

                    <hr />

                    {/* ROOMS & BEDS */}
                    <div>
                        <p className="font-semibold mb-2 text-black">Rooms and beds</p>

                        {[
                            { label: "Bedrooms", value: rooms, setter: setRooms },
                            { label: "Beds", value: beds, setter: setBeds },
                            { label: "Bathrooms", value: bathrooms, setter: setBathrooms },
                        ].map(({ label, value, setter }) => (

                            <div key={label} className="flex justify-between items-center py-1 text-black">

                                <span className="text-sm">{label}</span>

                                <div className="flex items-center gap-2">

                                    <button
                                        disabled={value === "Any"}
                                        onClick={() => decrement(setter)}
                                        className={`w-7 h-7 flex items-center justify-center rounded-full border text-sm transition ${value === "Any"
                                            ? "border-gray-200 text-gray-300"
                                            : "border-gray-400 hover:bg-gray-100"
                                            }`}
                                    >
                                        −
                                    </button>

                                    <span className="w-10 text-center text-sm font-medium">
                                        {value}
                                    </span>

                                    <button
                                        onClick={() => increment(setter)}
                                        className="w-7 h-7 flex items-center justify-center rounded-full border border-gray-400 text-sm hover:bg-gray-100 transition"
                                    >
                                        +
                                    </button>

                                </div>

                            </div>

                        ))}
                    </div>

                    <hr />

                    {/* AMENITIES */}
                    <div>
                        <p className="font-semibold mb-2 text-black text-center">
                            Amenities
                        </p>

                        <div className="flex flex-wrap justify-center gap-2">

                            {amenitiesList.map((item) => (
                                <button
                                    key={item}
                                    onClick={() => toggleAmenity(item)}
                                    className={`px-3 py-1 rounded-full shadow-sm text-xs text-black transition ${selectedAmenities.includes(item)
                                        ? "bg-[#7D9DCA] text-white"
                                        : "bg-gray-200 hover:bg-gray-300"
                                        }`}
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}