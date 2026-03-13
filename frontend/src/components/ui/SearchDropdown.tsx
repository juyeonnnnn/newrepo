"use client";
// src/components/ui/SearchDropdown.tsx

import { useEffect, useRef } from "react";
import Image from "next/image";

interface SearchDropdownProps {
    suggestions: string[];   // filtered list of location_area strings
    onSelect: (value: string) => void;
    onClose: () => void;
}

export default function SearchDropdown({ suggestions, onSelect, onClose }: SearchDropdownProps) {
    const ref = useRef<HTMLDivElement>(null);

    // Close when clicking outside
    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                onClose();
            }
        }
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, [onClose]);

    if (suggestions.length === 0) return null;

    return (
        <div
            ref={ref}
            style={{
                position: "absolute",
                top: "calc(100% + 8px)",
                left: 0,
                right: 0,
                backgroundColor: "#ffffff",
                borderRadius: "16px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)",
                overflow: "hidden",
                zIndex: 100,
                fontFamily: "'Poppins', sans-serif",
            }}
            // Prevent the input's onBlur from firing before onClick registers
            onMouseDown={(e) => e.preventDefault()}
        >
            {suggestions.map((suggestion, i) => (
                <button
                    key={suggestion}
                    onClick={() => { onSelect(suggestion); onClose(); }}
                    style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "13px 18px",
                        background: "none",
                        border: "none",
                        borderBottom: i < suggestions.length - 1 ? "1px solid #f0efed" : "none",
                        cursor: "pointer",
                        textAlign: "left",
                        transition: "background 0.1s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#f9f8f6")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
                >
                    <span style={{ flexShrink: 0, width: "20px", height: "20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Image
                            src="/images/location.png"
                            alt=""
                            width={18}
                            height={18}
                            style={{ objectFit: "contain", opacity: 0.55 }}
                            onError={(e) => {
                                // SVG fallback if sprite missing
                                e.currentTarget.style.display = "none";
                                const svg = document.createElement("div");
                                svg.innerHTML = `<svg width="18" height="18" fill="none" stroke="#78716c" strokeWidth="1.8" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`;
                                e.currentTarget.parentElement?.appendChild(svg.firstChild as Node);
                            }}
                        />
                    </span>

                    <span style={{
                        flex: 1,
                        fontSize: "0.875rem",
                        fontWeight: 400,
                        color: "#1c1917",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                    }}>
                        {suggestion}
                    </span>
                    <span style={{ flexShrink: 0, width: "18px", height: "18px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Image
                            src="/images/back.png"
                            alt=""
                            width={16}
                            height={16}
                            style={{ objectFit: "contain", opacity: 0.45 }}
                            onError={(e) => {
                                e.currentTarget.style.display = "none";
                                const svg = document.createElement("div");
                                svg.innerHTML = `<svg width="16" height="16" fill="none" stroke="#78716c" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>`;
                                e.currentTarget.parentElement?.appendChild(svg.firstChild as Node);
                            }}
                        />
                    </span>
                </button>
            ))}
        </div>
    );
}