"use client";
// src/components/ui/AccommodationCard.jsx

import { useState } from "react";

const STATUS = {
    available: "bg-emerald-500",
    occupied: "bg-red-400",
    reserved: "bg-amber-400",
    maintenance: "bg-stone-300",
};

// Placeholder shown when no image is provided
function ImagePlaceholder({ name, type }) {
    const initials = name
        ?.split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase();

    const colors = [
        "from-emerald-100 to-teal-200",
        "from-sky-100 to-blue-200",
        "from-violet-100 to-purple-200",
        "from-amber-100 to-orange-200",
    ];
    const color = colors[name?.charCodeAt(0) % colors.length] ?? colors[0];

    return (
        <div className={`w-full h-full bg-gradient-to-br ${color} flex flex-col items-center justify-center gap-2`}>
            <span className="text-3xl font-bold text-white drop-shadow">{initials}</span>
            {type && (
                <span className="text-xs text-white text-opacity-80 font-medium bg-white bg-opacity-30 px-2 py-0.5 rounded-full">
                    {type}
                </span>
            )}
        </div>
    );
}

export default function AccommodationCard({ accommodation }) {
    const [saved, setSaved] = useState(false);

    const { id, name, city, type, monthly_rate, rating, review_count, images = [], rooms = [] } = accommodation;

    const hasImage = images && images.length > 0;
    const availableRooms = rooms.filter((r) => r.status === "available").length;

    return (
        <a
            href={`/dashboard/accommodations/${id}`}
            className="group block bg-white rounded-2xl overflow-hidden border border-stone-200 hover:border-stone-300 hover:shadow-md transition-all duration-200"
        >
            {/* Image / Placeholder */}
            <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                {hasImage ? (
                    <img
                        src={images[0]}
                        alt={name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <ImagePlaceholder name={name} type={type} />
                )}

                {/* Save button */}
                <button
                    onClick={(e) => { e.preventDefault(); setSaved((s) => !s); }}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-white bg-opacity-80 hover:bg-opacity-100 transition shadow-sm"
                >
                    <svg
                        className={`w-4 h-4 transition-colors ${saved ? "fill-red-500 text-red-500" : "text-stone-500"}`}
                        fill={saved ? "currentColor" : "none"}
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </button>

                {/* Type badge (only shown when there IS an image) */}
                {hasImage && type && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-white bg-opacity-90 text-stone-700 text-xs font-semibold rounded-full shadow-sm">
                        {type}
                    </span>
                )}
            </div>

            {/* Info */}
            <div className="p-4 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-stone-900 text-sm leading-tight line-clamp-1 group-hover:text-emerald-700 transition-colors">
                        {name}
                    </p>
                    {rating && (
                        <span className="flex items-center gap-0.5 text-xs text-stone-700 font-medium flex-shrink-0">
                            <svg className="w-3 h-3 fill-emerald-500" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            {rating}
                        </span>
                    )}
                </div>

                <p className="text-xs text-stone-400">{city}</p>

                <div className="flex items-center justify-between pt-1">
                    <div>
                        <span className="text-sm font-bold text-stone-900">
                            ₱{monthly_rate ? Number(monthly_rate).toLocaleString() : "—"}
                        </span>
                        <span className="text-xs text-stone-400"> / month</span>
                    </div>
                    {rooms.length > 0 && (
                        <span className={`flex items-center gap-1 text-xs font-medium ${availableRooms > 0 ? "text-emerald-600" : "text-red-500"}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${availableRooms > 0 ? STATUS.available : STATUS.occupied}`} />
                            {availableRooms > 0 ? `${availableRooms} available` : "Full"}
                        </span>
                    )}
                </div>
            </div>
        </a>
    );
}