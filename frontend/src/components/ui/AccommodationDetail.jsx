"use client";
// src/components/ui/AccommodationDetail.jsx

import { useState } from "react";
import ImageGallery from "@/components/ui/ImageGallery";
import AmenityList from "@/components/ui/AmenityList";
import BookingPanel from "@/components/ui/BookingPanel";
import HostCard from "@/components/ui/HostCard";
import RoomList from "@/components/ui/RoomList";
import ReviewSummary from "@/components/ui/ReviewSummary";

export default function AccommodationDetail({ accommodation }) {
    const [showAllAmenities, setShowAllAmenities] = useState(false);

    const {
        name, description, address, city, type,
        max_occupants, monthly_rate, images = [],
        amenities = [], rooms = [], manager,
        rating, review_count, rules = [],
    } = accommodation;

    const visibleAmenities = showAllAmenities ? amenities : amenities.slice(0, 6);

    return (
        <div className="min-h-screen bg-white">
            {/* Top nav */}
            <div className="sticky top-0 z-30 bg-white border-b border-stone-200 px-6 py-3">
                <div className="max-w-6xl mx-auto flex items-center gap-4">
                    <a
                        href="/dashboard/accommodations"
                        className="flex items-center gap-2 text-sm text-stone-600 hover:text-stone-900 transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to listings
                    </a>
                    <div className="flex-1" />
                    <button className="flex items-center gap-1 text-sm text-stone-600 hover:text-stone-900 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                        </svg>
                        Share
                    </button>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-8">
                {/* Title */}
                <h1 className="text-3xl font-bold text-stone-900 mb-2">{name}</h1>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-2 text-sm text-stone-600 mb-6">
                    {rating && (
                        <span className="flex items-center gap-1 font-semibold text-stone-800">
                            <svg className="w-4 h-4 fill-emerald-500 text-emerald-500" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            {rating}
                        </span>
                    )}
                    {review_count && <span className="underline cursor-pointer">{review_count} reviews</span>}
                    <span>·</span>
                    <span>{city || address}</span>
                    {type && <><span>·</span><span>{type}</span></>}
                </div>

                {/* Gallery */}
                <ImageGallery images={images} name={name} type={type} />

                {/* Two-column layout */}
                <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Left */}
                    <div className="lg:col-span-2 space-y-10">

                        {/* Summary */}
                        <div className="pb-8 border-b border-stone-200">
                            <h2 className="text-xl font-semibold text-stone-900 mb-1">
                                {type} · {city}
                            </h2>
                            <div className="flex flex-wrap gap-4 text-stone-500 text-sm mt-2">
                                {max_occupants && (
                                    <span className="flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        Up to {max_occupants} occupants
                                    </span>
                                )}
                                {rooms.length > 0 && (
                                    <span className="flex items-center gap-1">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                        </svg>
                                        {rooms.length} rooms
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Manager */}
                        {manager && <HostCard manager={manager} />}

                        {/* Highlights */}
                        <div className="pb-8 border-b border-stone-200 space-y-5">
                            <div className="flex gap-4">
                                <svg className="w-8 h-8 flex-shrink-0 text-stone-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                                <div>
                                    <p className="font-semibold text-stone-800">Verified accommodation</p>
                                    <p className="text-sm text-stone-500">Reviewed and approved by NestUP admin.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <svg className="w-8 h-8 flex-shrink-0 text-stone-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <div>
                                    <p className="font-semibold text-stone-800">Near UPLB campus</p>
                                    <p className="text-sm text-stone-500">{address}</p>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        {description && (
                            <div className="pb-8 border-b border-stone-200">
                                <p className="text-stone-700 leading-relaxed whitespace-pre-line">{description}</p>
                            </div>
                        )}

                        {/* Rooms */}
                        {rooms.length > 0 && (
                            <div className="pb-8 border-b border-stone-200">
                                <h2 className="text-xl font-semibold text-stone-900 mb-5">Available Rooms</h2>
                                <RoomList rooms={rooms} />
                            </div>
                        )}

                        {/* Amenities */}
                        {amenities.length > 0 && (
                            <div className="pb-8 border-b border-stone-200">
                                <h2 className="text-xl font-semibold text-stone-900 mb-5">What this place offers</h2>
                                <AmenityList amenities={visibleAmenities} />
                                {amenities.length > 6 && (
                                    <button
                                        onClick={() => setShowAllAmenities(!showAllAmenities)}
                                        className="mt-5 px-5 py-2.5 border border-stone-800 rounded-lg text-sm font-semibold text-stone-800 hover:bg-stone-100 transition-colors"
                                    >
                                        {showAllAmenities ? "Show less" : `Show all ${amenities.length} amenities`}
                                    </button>
                                )}
                            </div>
                        )}

                        {/* Reviews */}
                        <ReviewSummary rating={rating} reviewCount={review_count} />

                        {/* Rules */}
                        {rules.length > 0 && (
                            <div className="pb-8 border-b border-stone-200">
                                <h2 className="text-xl font-semibold text-stone-900 mb-5">House rules</h2>
                                <ul className="space-y-3 text-stone-600 text-sm">
                                    {rules.map((rule, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                                            </svg>
                                            {rule}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Right — sticky booking panel */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-20">
                            <BookingPanel
                                monthlyRate={monthly_rate}
                                accommodationId={accommodation.id}
                                rating={rating}
                                reviewCount={review_count}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}