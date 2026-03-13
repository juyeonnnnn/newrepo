"use client";
// src/components/ui/ImageGallery.tsx
// Defining components inside render causes "Cannot create components during render" error.

import { useState } from "react";

const galleryheight = 400;
const GAP = 4;

function XBox({ label = "", sublabel = "" }: { label?: string; sublabel?: string }) {
    return (
        <div style={{ position: "relative", width: "100%", height: "100%", backgroundColor: "#e5e7eb" }}>
            <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
            >
                <line x1="0" y1="0" x2="100" y2="100" stroke="#c4c8cc" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                <line x1="100" y1="0" x2="0" y2="100" stroke="#c4c8cc" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
            {label && (
                <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
                    <span style={{ fontFamily: "'Poppins',sans-serif", fontWeight: 700, fontSize: "1.5rem", color: "#9ca3af" }}>{label}</span>
                    {sublabel && <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: "0.75rem", color: "#9ca3af", marginTop: "4px" }}>{sublabel}</span>}
                </div>
            )}
        </div>
    );
}

interface GallerySlotProps {
    src?: string;
    alt: string;
    index: number;
    large?: boolean;
    label?: string;
    sublabel?: string;
    hasImages: boolean;
    onClick: (index: number) => void;
}

// GallerySlot
function GallerySlot({ src, alt, index, large, label, sublabel, hasImages, onClick }: GallerySlotProps) {
    return (
        <div
            onClick={() => hasImages && onClick(index)}
            style={{
                position: "relative",
                width: "100%",
                height: "100%",
                overflow: "hidden",
                cursor: hasImages ? "pointer" : "default",
                backgroundColor: "#e5e7eb",
            }}
        >
            {src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={src}
                    alt={alt}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
            ) : (
                <XBox label={large ? (label ?? "") : ""} sublabel={large ? (sublabel ?? "") : ""} />
            )}
        </div>
    );
}

// Main component

interface ImageGalleryProps {
    images?: string[];
    name?: string;
    type?: string;
}

export default function ImageGallery({ images = [], name = "", type = "" }: ImageGalleryProps) {
    const [modalOpen, setModalOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);

    const hasImages = images.length > 0;
    const initials = name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();

    const openModal = (i: number) => { setActiveIndex(i); setModalOpen(true); };

    return (
        <>
            {/* Gallery grid: 3fr left | 2fr right (2×2) */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "3fr 2fr",
                    gap: `${GAP}px`,
                    height: `${galleryheight}px`,
                    borderRadius: "16px",
                    overflow: "hidden",
                    position: "relative",
                }}
            >
                {/* Large left slot */}
                <GallerySlot
                    src={images[0]}
                    alt={name}
                    index={0}
                    large
                    label={initials}
                    sublabel={type}
                    hasImages={hasImages}
                    onClick={openModal}
                />

                {/* Right 2×2 grid */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gridTemplateRows: "1fr 1fr",
                    gap: `${GAP}px`,
                }}>
                    {[1, 2, 3, 4].map((i) => (
                        <GallerySlot
                            key={i}
                            src={images[i]}
                            alt={`${name} ${i + 1}`}
                            index={i}
                            hasImages={hasImages}
                            onClick={openModal}
                        />
                    ))}
                </div>

                {/* No photos badge */}
                {!hasImages && (
                    <div style={{
                        position: "absolute", bottom: "12px", left: "12px",
                        display: "flex", alignItems: "center", gap: "6px",
                        backgroundColor: "rgba(255,255,255,0.85)", borderRadius: "999px",
                        padding: "4px 12px",
                        fontFamily: "'Poppins',sans-serif", fontSize: "0.75rem", color: "#78716c",
                        pointerEvents: "none",
                    }}>
                        <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        No photos yet
                    </div>
                )}

                {/* Show all button */}
                {hasImages && (
                    <button
                        onClick={() => openModal(0)}
                        style={{
                            position: "absolute", bottom: "12px", right: "12px",
                            fontFamily: "'Poppins',sans-serif", fontSize: "0.8125rem", fontWeight: 600,
                            color: "#1c1917", backgroundColor: "white",
                            border: "1px solid #d6d3d1", borderRadius: "8px",
                            padding: "6px 14px", cursor: "pointer",
                        }}
                    >
                        Show all photos
                    </button>
                )}
            </div>
            {modalOpen && hasImages && (
                <div style={{ position: "fixed", inset: 0, zIndex: 50, backgroundColor: "rgba(0,0,0,0.95)", display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px" }}>
                        <button onClick={() => setModalOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "white" }}>
                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <span style={{ color: "white", fontFamily: "'Poppins',sans-serif", fontSize: "0.875rem" }}>{activeIndex + 1} / {images.length}</span>
                        <div style={{ width: 24 }} />
                    </div>
                    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", padding: "0 56px" }}>
                        <button onClick={() => setActiveIndex((i) => (i - 1 + images.length) % images.length)}
                            style={{ position: "absolute", left: "8px", background: "none", border: "none", cursor: "pointer", color: "white" }}>
                            <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
                        </button>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={images[activeIndex]} alt={name} style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain", borderRadius: "12px" }} />
                        <button onClick={() => setActiveIndex((i) => (i + 1) % images.length)}
                            style={{ position: "absolute", right: "8px", background: "none", border: "none", cursor: "pointer", color: "white" }}>
                            <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                        </button>
                    </div>
                    <div style={{ display: "flex", gap: "8px", justifyContent: "center", padding: "12px 24px", overflowX: "auto" }}>
                        {images.map((src, i) => (
                            <button key={i} onClick={() => setActiveIndex(i)}
                                style={{ width: "60px", height: "44px", flexShrink: 0, borderRadius: "8px", overflow: "hidden", border: `2px solid ${i === activeIndex ? "white" : "transparent"}`, opacity: i === activeIndex ? 1 : 0.5, cursor: "pointer", padding: 0 }}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </>
    );
}