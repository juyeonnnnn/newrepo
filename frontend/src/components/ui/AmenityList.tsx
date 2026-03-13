// src/components/ui/AmenityList.tsx
// Server Component — two-column grid, sprite images from /public/images/

import Image from "next/image";

const P: React.CSSProperties = { fontFamily: "'Poppins', sans-serif" };

const AMENITY_IMAGE_MAP: Record<string, string> = {
    "wifi": "/images/wifi.png",
    "kitchen": "/images/kitchen.png",
    "parking": "/images/parking.png",
    "laundry": "/images/laundry.png",
    "laundry area": "/images/laundry.png",
    "cctv": "/images/cctv.png",
    "study room": "/images/study-room.png",
    "study hall": "/images/study-room.png",
    "water": "/images/water.png",
    "electricity": "/images/electricity.png",
    "canteen": "/images/canteen.png",
    "chapel": "/images/chapel.png",
    "recreation room": "/images/recreation-room.png",
    "private bathroom": "/images/bathroom.png",
    "air conditioning": "/images/aircon.png",
    "mini kitchen": "/images/kitchen.png",
    "security": "/images/security.png",
};

function FallbackIcon() {
    return (
        <svg width="20" height="20" fill="none" stroke="#5C7A50" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
    );
}

export default function AmenityList({ amenities = [] }: { amenities?: string[] }) {
    return (
        /* Two-column grid — responsive: single column on very narrow screens */
        <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "14px 24px",
            ...P,
        }}>
            {amenities.map((amenity, i) => {
                const key = amenity.toLowerCase().trim();
                const src = AMENITY_IMAGE_MAP[key];

                return (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
                        <div style={{ width: "20px", height: "20px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            {src ? (
                                <Image
                                    src={src}
                                    alt={amenity}
                                    width={20}
                                    height={20}
                                    style={{ objectFit: "contain" }}
                                    onError={(e) => (e.currentTarget.style.display = "none")}
                                />
                            ) : (
                                <FallbackIcon />
                            )}
                        </div>
                        <span style={{ fontSize: "0.875rem", fontWeight: 300, color: "#44403c", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {amenity}
                        </span>
                    </div>
                );
            })}
        </div>
    );
}