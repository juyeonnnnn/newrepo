"use client";
// src/components/ui/BookingPanel.tsx

import { useState } from "react";
import { useRouter } from "next/navigation";

const P: React.CSSProperties = { fontFamily: "'Poppins', sans-serif" };

interface BookingPanelProps {
    monthlyRate: number;
    accommodationId: string;
    rating?: number;
    reviewCount?: number;
}

export default function BookingPanel({ monthlyRate, accommodationId, rating, reviewCount }: BookingPanelProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleApply = () => {
        setLoading(true);
        router.push(`/dashboard/applications/new?accommodation_id=${accommodationId}`);
    };

    const fmt = (n: number) => Number(n).toLocaleString();

    const btnDefault = "linear-gradient(180deg, #6d9060 0%, #3a5a2a 100%)";
    const btnHover = "linear-gradient(180deg, #82a874 0%, #4a6a3a 100%)";
    const btnActive = "linear-gradient(180deg, #4a6a3a 0%, #2a4a1a 100%)";

    const HR = () => (
        <hr style={{ border: "none", borderTop: "1px solid #e7e5e4", margin: 0 }} />
    );

    return (
        <div style={{
            ...P,
            backgroundColor: "#ffffff",
            border: "1px solid #e7e5e4",
            borderRadius: "20px",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
        }}>

            {/* Price + rating */}
            <div>
                <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                    <span style={{ fontSize: "1.75rem", fontWeight: 700, color: "#1c1917" }}>
                        ₱ {monthlyRate ? fmt(monthlyRate) : "—"}
                    </span>
                    <span style={{ fontSize: "0.875rem", fontWeight: 400, color: "#78716c" }}>/month</span>
                </div>
                {rating && (
                    <div style={{ display: "flex", alignItems: "center", gap: "5px", marginTop: "4px" }}>
                        <svg width="14" height="14" fill="#5C7A50" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span style={{ fontWeight: 600, fontSize: "0.875rem", color: "#1c1917" }}>{rating}</span>
                        {reviewCount && (
                            <span style={{ fontSize: "0.8125rem", color: "#78716c" }}>
                                {reviewCount} reviews
                            </span>
                        )}
                    </div>
                )}
            </div>

            <hr />

            {/* Fee rows */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {[
                    ["Application fee", "Free"],
                    ["Processing time", "3-5 business days"],
                    ["Move-In", "Upon approval"],
                ].map(([label, value]) => (
                    <div key={label} style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
                        <span style={{ fontSize: "0.875rem", color: "#57534e" }}>{label}</span>
                        <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "#1c1917", textAlign: "right" }}>{value}</span>
                    </div>
                ))}
            </div>

            <hr />

            {/* Apply button — gradient */}
            <button
                onClick={handleApply}
                disabled={loading}
                style={{
                    ...P,
                    width: "100%",
                    padding: "14px",
                    background: loading ? "#9ca3af" : btnDefault,
                    color: "#ffffff",
                    fontWeight: 600,
                    fontSize: "0.9375rem",
                    border: "none",
                    borderRadius: "999px",
                    cursor: loading ? "not-allowed" : "pointer",
                    transition: "background 0.15s",
                    letterSpacing: "0.01em",
                }}
                onMouseEnter={(e) => { if (!loading) e.currentTarget.style.background = btnHover; }}
                onMouseLeave={(e) => { if (!loading) e.currentTarget.style.background = btnDefault; }}
                onMouseDown={(e) => { if (!loading) e.currentTarget.style.background = btnActive; }}
                onMouseUp={(e) => { if (!loading) e.currentTarget.style.background = btnHover; }}
            >
                {loading ? "Redirecting…" : "Apply for this accomodation"}
            </button>

            {/* Disclaimer */}
            <p style={{ fontSize: "0.8125rem", textAlign: "center", color: "#a8a29e", margin: 0, lineHeight: 1.5 }}>
                You won&apos;t be charged yet. Your application will be reviewed by the dorm manager.
            </p>

            {/* Move-in breakdown — white rounded card */}
            {!!monthlyRate && (
                <div style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e7e5e4",
                    borderRadius: "14px",
                    padding: "16px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ fontSize: "0.875rem", color: "#57534e" }}>Monthly rent</span>
                        <span style={{ fontSize: "0.875rem", color: "#57534e" }}>PHP {fmt(monthlyRate)}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ fontSize: "0.875rem", color: "#57534e" }}>Security deposit (1 mo.)</span>
                        <span style={{ fontSize: "0.875rem", color: "#57534e" }}>PHP {fmt(monthlyRate)}</span>
                    </div>
                    <hr />
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ fontSize: "0.875rem", fontWeight: 700, color: "#1c1917" }}>Move-in total</span>
                        <span style={{ fontSize: "0.875rem", fontWeight: 700, color: "#1c1917" }}>PHP {fmt(monthlyRate * 2)}</span>
                    </div>
                </div>
            )}
        </div>
    );
}