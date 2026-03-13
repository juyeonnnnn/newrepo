// src/components/ui/HostCard.tsx
// Server Component

import { Manager } from "@/types/accommodation";
import Image from "next/image";

const POPPINS: React.CSSProperties = { fontFamily: "'Poppins', sans-serif" };

export default function HostCard({ manager }: { manager: Manager }) {
    const joinYear = manager?.created_at ? new Date(manager.created_at).getFullYear() : null;
    const yearsManaging = joinYear ? new Date().getFullYear() - joinYear : null;

    return (
        <div style={{ display: "flex", alignItems: "center", gap: "16px", ...POPPINS }}>
            {/* Avatar — X-box placeholder matching wireframe */}
            <div style={{
                width: "64px",
                height: "64px",
                border: "1px solid #d6d3d1",
                borderRadius: "8px",
                backgroundColor: "#f5f5f4",
                flexShrink: 0,
                overflow: "hidden",
                position: "relative",
            }}>
                {manager.avatar_url ? (
                    <Image src={manager.avatar_url} alt={manager.full_name} width={64} height={64} style={{ objectFit: "cover" }} />
                ) : (
                    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" style={{ display: "block" }}>
                        <rect x="0.5" y="0.5" width="63" height="63" stroke="#d6d3d1" />
                        <line x1="0" y1="0" x2="64" y2="64" stroke="#d6d3d1" strokeWidth="1" />
                        <line x1="64" y1="0" x2="0" y2="64" stroke="#d6d3d1" strokeWidth="1" />
                    </svg>
                )}
            </div>
            <div>
                <p style={{ fontWeight: 600, fontSize: "0.875rem", color: "#1c1917", margin: "0 0 2px 0" }}>
                    Managed by {manager.full_name}
                </p>
                <p style={{ fontWeight: 300, fontSize: "0.75rem", color: "#78716c", margin: 0 }}>
                    Good reviews{yearsManaging ? `, ${yearsManaging} year${yearsManaging !== 1 ? "s" : ""} managing` : ""}
                </p>
            </div>
        </div>
    );
}