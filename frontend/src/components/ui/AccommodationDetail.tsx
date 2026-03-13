"use client";
// src/components/ui/AccommodationDetail.tsx

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/navigation";
import ImageGallery from "@/components/ui/ImageGallery";
import AmenityList from "@/components/ui/AmenityList";
import BookingPanel from "@/components/ui/BookingPanel";
import HostCard from "@/components/ui/HostCard";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { Accommodation } from "@/types/accommodation";

const AccommodationMap = dynamic(
    () => import("@/components/ui/AccommodationMap"),
    {
        ssr: false,
        loading: () => (
            <div style={{
                width: "100%", height: "320px", borderRadius: "16px",
                border: "1px solid #d6d3d1", backgroundColor: "#f5f5f4",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'Poppins', sans-serif", fontSize: "0.875rem",
                color: "#a8a29e",
            }}>
                Loading map…
            </div>
        ),
    }
);

const S: React.CSSProperties = { fontFamily: "'Sora', sans-serif" };
const P: React.CSSProperties = { fontFamily: "'Poppins', sans-serif" };

const SUBTITLE_OFFSET = "76px";

const CSS = `
  .nd-wrap { max-width: 1000px; margin: 0 auto; padding: 32px 16px; }

  .nd-row {
    display: flex;
    gap: 32px;
    align-items: flex-start;
    margin-top: 28px;
  }
  .nd-left {
    flex: 3;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 22px;
  }
  /* nd-right: stretch container — sticky lives inside it */
  .nd-right {
    flex: 2;
    flex-shrink: 0;
    align-self: stretch;
    position: relative;
  }
  /* nd-panel-wrap: the actual sticky element inside nd-right */
  .nd-panel-wrap {
    position: sticky;
    top: 80px;
    padding-top: ${SUBTITLE_OFFSET};
  }
  .nd-map-row { margin-top: 32px; }

  /* Stats pills */
  .nd-stats { display: flex; flex-wrap: wrap; gap: 10px; }
  .nd-stat-pill {
    display: flex; align-items: center; gap: 7px;
    background: #fff; border: 1px solid #e7e5e4;
    border-radius: 999px; padding: 6px 14px;
    font-family: 'Poppins', sans-serif; font-size: 0.8125rem;
    color: #44403c; white-space: nowrap;
  }

  /* Coords badge — shown in subtitle below the gallery */
  .nd-coords {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-family: 'Poppins', sans-serif;
    font-size: 0.75rem;
    font-weight: 400;
    color: #a8a29e;
    background: #f5f5f4;
    border: 1px solid #e7e5e4;
    border-radius: 999px;
    padding: 3px 10px;
    margin-top: 6px;
    width: fit-content;
    letter-spacing: 0.01em;
    user-select: all;
  }

  @media (max-width: 639px) {
    .nd-row        { flex-direction: column; gap: 20px; }
    .nd-right      { align-self: auto; }
    .nd-panel-wrap { position: static; padding-top: 0; width: 100%; }
    .nd-left       { gap: 18px; }
  }
`;

export default function AccommodationDetail({ accommodation }: { accommodation: Accommodation }) {
    const router = useRouter();
    const [saved, setSaved] = useState(false);
    const [showAll, setShowAll] = useState(false);

    const {
        name, description, address, city, type,
        max_occupants, monthly_rate, images = [],
        amenities = [], manager, rating, review_count,
        near_campus, distance_to_campus, rooms = [],
        latitude, longitude,
    } = accommodation;

    // Room stats 
    const totalRooms = rooms.length;
    const availableRooms = rooms.filter((r) => r.status === "available").length;
    const totalCapacity = rooms.reduce((sum, r) => sum + (r.capacity ?? 0), 0);
    const maxPerRoom = rooms.reduce((max, r) => Math.max(max, r.capacity ?? 0), 0);

    // const subtitleLine = [
    //     max_occupants ? `Up to ${max_occupants} occupants` : totalCapacity ? `${totalCapacity} total beds` : null,
    //     totalRooms ? `${totalRooms} room${totalRooms !== 1 ? "s" : ""}` : null,
    // ].filter(Boolean).join("  ·  ");

    // Format coords for display: 4 decimal places
    const coordsLabel = `${latitude.toFixed(4)}° N, ${longitude.toFixed(4)}° E`;

    const visibleAmenities = showAll ? amenities : amenities.slice(0, 8);

    return (
        <div className="page-bg" style={{ display: "flex", flexDirection: "column", ...P }}>
            <style>{CSS}</style>
            <Navbar />

            <main style={{ flex: 1, width: "100%" }}>
                <div className="nd-wrap">

                    {/* ── Back ── */}
                    <button
                        onClick={() => router.back()}
                        style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "none", border: "none", cursor: "pointer", ...P, fontSize: "0.875rem", color: "#57534e", padding: "0 0 14px 0" }}
                        aria-label="Go back"
                    >
                        <Image src="/images/back.png" alt="" width={18} height={18} style={{ objectFit: "contain" }} onError={(e) => { e.currentTarget.style.display = "none"; }} />
                        Back
                    </button>

                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px", marginBottom: "20px" }}>
                        <h1 style={{ ...S, fontSize: "clamp(1.5rem,5vw,2.25rem)", fontWeight: 700, color: "#1c1917", margin: 0, lineHeight: 1.2 }}>
                            {name}
                        </h1>
                        <button
                            onClick={() => setSaved((s) => !s)}
                            aria-label={saved ? "Remove from saved" : "Save"}
                            style={{ background: "none", border: "none", cursor: "pointer", padding: "4px", flexShrink: 0, marginTop: "4px", transition: "transform 0.15s" }}
                            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.15)")}
                            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                        >
                            <svg width="28" height="28" viewBox="0 0 24 24"
                                fill={saved ? "#8B3A3A" : "none"} stroke="#8B3A3A" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </button>
                    </div>

                    {/* ── Gallery ── */}
                    <ImageGallery images={images} name={name} type={type} />
                    <div className="nd-row">
                        <div className="nd-left">

                            {/* Subtitle */}
                            <div>
                                <h2 style={{ ...S, fontSize: "1.125rem", fontWeight: 600, color: "#1c1917", margin: "0 0 4px 0" }}>
                                    {type} · {city}
                                </h2>
                                {/* Coordinates badge */}
                                <div className="nd-coords">
                                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round"
                                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    {coordsLabel}
                                </div>
                            </div>

                            {/* ── Stats pills ── */}
                            {(totalRooms > 0 || max_occupants) && (
                                <div className="nd-stats">
                                    {totalRooms > 0 && (
                                        <div className="nd-stat-pill">
                                            <svg width="15" height="15" fill="none" stroke="#5C7A50" strokeWidth="2" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                            </svg>
                                            <span><strong>{totalRooms}</strong> room{totalRooms !== 1 ? "s" : ""}</span>
                                        </div>
                                    )}
                                    {totalRooms > 0 && (
                                        <div className="nd-stat-pill" style={{ borderColor: availableRooms > 0 ? "#bbf7d0" : "#fecaca", color: availableRooms > 0 ? "#166534" : "#991b1b" }}>
                                            <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: availableRooms > 0 ? "#22c55e" : "#ef4444", flexShrink: 0 }} />
                                            <span><strong>{availableRooms}</strong> available</span>
                                        </div>
                                    )}
                                    {/* {maxPerRoom > 0 && (
                                        <div className="nd-stat-pill">
                                            <svg width="15" height="15" fill="none" stroke="#78716c" strokeWidth="2" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                            </svg>
                                            <span>Up to <strong>{maxPerRoom}</strong> per room</span>
                                        </div>
                                    )} */}
                                    {max_occupants && (
                                        <div className="nd-stat-pill">
                                            <svg width="15" height="15" fill="none" stroke="#78716c" strokeWidth="2" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            <span><strong>{max_occupants}</strong> max occupants</span>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Matches your preferences */}
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", backgroundColor: "#F4F1EA", border: "1px solid #e7e5e4", borderRadius: "14px", padding: "12px 16px", gap: "8px" }}>
                                <span style={{ ...P, fontSize: "0.875rem", fontWeight: 600, color: "#1c1917" }}>Matches your preferences</span>
                                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
                                    <Image src="/images/occupants.png" alt="Occupants" width={20} height={20} style={{ objectFit: "contain", opacity: 0.6 }} onError={(e) => (e.currentTarget.style.display = "none")} />
                                    <Image src="/images/study.png" alt="Study" width={20} height={20} style={{ objectFit: "contain", opacity: 0.6 }} onError={(e) => (e.currentTarget.style.display = "none")} />
                                    <Image src="/images/wifi.png" alt="WiFi" width={20} height={20} style={{ objectFit: "contain", opacity: 0.6 }} onError={(e) => (e.currentTarget.style.display = "none")} />
                                </div>
                            </div>

                            {/* Manager */}
                            {manager && <HostCard manager={manager} />}

                            {/* Verified + Location */}
                            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                                <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                                    <Image src="/images/verified.png" alt="Verified" width={20} height={20} style={{ objectFit: "contain", flexShrink: 0, marginTop: "2px" }} onError={(e) => (e.currentTarget.style.display = "none")} />
                                    <div>
                                        <p style={{ ...P, fontWeight: 600, fontSize: "0.875rem", color: "#1c1917", margin: "0 0 2px 0" }}>Verified accommodation</p>
                                        <p style={{ ...P, fontWeight: 300, fontSize: "0.75rem", color: "#78716c", margin: 0 }}>Reviewed and approved by NestUP admin</p>
                                    </div>
                                </div>
                                <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                                    <Image src="/images/location.png" alt="Location" width={20} height={20} style={{ objectFit: "contain", flexShrink: 0, marginTop: "2px" }} onError={(e) => (e.currentTarget.style.display = "none")} />
                                    <div>
                                        <p style={{ ...P, fontWeight: 600, fontSize: "0.875rem", color: "#1c1917", margin: "0 0 2px 0" }}>
                                            {near_campus ? "Near UPLB Campus" : "Off-campus accommodation"}
                                        </p>
                                        <p style={{ ...P, fontWeight: 300, fontSize: "0.75rem", color: "#78716c", margin: "0 0 2px 0" }}>{address}</p>
                                        <p style={{ ...P, fontWeight: 300, fontSize: "0.75rem", color: near_campus ? "#5C7A50" : "#a8a29e", margin: 0 }}>
                                            {distance_to_campus}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            {description && (
                                <p style={{ ...P, fontSize: "0.875rem", fontWeight: 300, color: "#57534e", lineHeight: 1.7, whiteSpace: "pre-line", margin: 0 }}>
                                    {description}
                                </p>
                            )}

                            {/* Amenities */}
                            {amenities.length > 0 && (
                                <div>
                                    <h2 style={{ ...S, fontSize: "1.125rem", fontWeight: 700, color: "#1c1917", margin: "0 0 14px 0" }}>
                                        What this place offers
                                    </h2>
                                    <AmenityList amenities={visibleAmenities} />
                                    {amenities.length > 8 && (
                                        <button onClick={() => setShowAll((v) => !v)}
                                            style={{ ...P, marginTop: "14px", padding: "8px 22px", border: "1px solid #a8a29e", borderRadius: "999px", backgroundColor: "transparent", fontSize: "0.875rem", fontWeight: 600, color: "#44403c", cursor: "pointer" }}>
                                            {showAll ? "Show less" : `Show all ${amenities.length} amenities`}
                                        </button>
                                    )}
                                </div>
                            )}

                        </div>
                        <div className="nd-right">
                            <div className="nd-panel-wrap">
                                <BookingPanel
                                    monthlyRate={monthly_rate}
                                    accommodationId={accommodation.id}
                                    rating={rating}
                                    reviewCount={review_count}
                                />
                            </div>
                        </div>

                    </div>
                    <div className="nd-map-row">
                        <h2 style={{ ...S, fontSize: "1.125rem", fontWeight: 700, color: "#1c1917", margin: "0 0 6px 0" }}>
                            Where you&apos;ll be residing
                        </h2>
                        <p style={{ ...P, fontSize: "0.8125rem", fontWeight: 300, color: "#78716c", margin: "0 0 14px 0" }}>
                            {address} &nbsp;·&nbsp; {coordsLabel}
                        </p>
                        <AccommodationMap
                            latitude={latitude}
                            longitude={longitude}
                            name={name}
                            address={address}
                            type={type}
                        />
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
}