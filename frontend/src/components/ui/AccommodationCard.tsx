"use client";
// src/components/ui/AccommodationCard.tsx

import { useState } from "react";
import Link from "next/link";
import { Accommodation } from "@/types/accommodation";

function ImagePlaceholder({ name, type }: { name: string; type?: string }) {
    const initials = name
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase();

    const colors = [
        ["#d1fae5", "#6ee7b7"],
        ["#dbeafe", "#93c5fd"],
        ["#ede9fe", "#c4b5fd"],
        ["#fef3c7", "#fcd34d"],
    ];
    const [bg, accent] = colors[name.charCodeAt(0) % colors.length];

    return (
        <div
            className="w-full h-full flex flex-col items-center justify-center gap-2"
            style={{ background: `linear-gradient(135deg, ${bg}, ${accent})` }}
        >
            <span className="text-3xl font-bold text-white drop-shadow">{initials}</span>
            {type && (
                <span className="text-xs text-white/80 font-medium bg-white/30 px-2 py-0.5 rounded-full">
                    {type}
                </span>
            )}
        </div>
    );
}

export default function AccommodationCard({ accommodation }: { accommodation: Accommodation }) {
    const [saved, setSaved] = useState(false);
    const { id, name, city, type, monthly_rate, rating, images = [], rooms = [] } = accommodation;

    const hasImage = images.length > 0;
    const availableRooms = rooms.filter((r) => r.status === "available").length;

    return (
        <Link
            href={`/dashboard/accommodations/${id}`}
            className="group block bg-white rounded-2xl overflow-hidden border border-stone-200 hover:shadow-md transition-all duration-200"
            style={{ fontFamily: "'Poppins', sans-serif" }}
        >
            <div className="relative overflow-hidden bg-stone-100" style={{ height: "200px" }}>
                {hasImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={images[0]}
                        alt={name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <ImagePlaceholder name={name} type={type} />
                )}
                <button
                    onClick={(e) => { e.preventDefault(); setSaved((s) => !s); }}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-white/80 hover:bg-white transition shadow-sm"
                    aria-label="Save"
                >
                    <svg
                        className="w-4 h-4 transition-colors"
                        fill={saved ? "#8B3A3A" : "none"}
                        stroke="#8B3A3A"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </button>

                {hasImage && type && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 text-stone-700 text-xs font-semibold rounded-full shadow-sm">
                        {type}
                    </span>
                )}
            </div>

            {/* Info */}
            <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="font-semibold text-stone-900 text-sm leading-tight line-clamp-1">
                        {name}
                    </p>
                    {rating && (
                        <span className="flex items-center gap-0.5 text-xs text-stone-700 font-medium flex-shrink-0">
                            <svg className="w-3 h-3" fill="#F5A623" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            {rating}
                        </span>
                    )}
                </div>

                <p className="text-xs text-stone-400 mb-3">{city}</p>

                <div className="flex items-center justify-between">
                    <div>
                        <span className="text-sm font-bold text-stone-900">
                            ₱{monthly_rate ? Number(monthly_rate).toLocaleString() : "—"}
                        </span>
                        <span className="text-xs text-stone-400"> / month</span>
                    </div>
                    {rooms.length > 0 && (
                        <span
                            className="flex items-center gap-1 text-xs font-medium"
                            style={{ color: availableRooms > 0 ? "#5C7A50" : "#dc2626" }}
                        >
                            <span
                                className="w-1.5 h-1.5 rounded-full"
                                style={{ backgroundColor: availableRooms > 0 ? "#5C7A50" : "#dc2626" }}
                            />
                            {availableRooms > 0 ? `${availableRooms} available` : "Full"}
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
}