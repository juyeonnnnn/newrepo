"use client";
// src/components/ui/AccommodationMap.tsx
// Descriptoin: Renders a Leaflet map pinned to the accommodation's latitude/longitude. Shows a custom maroon marker with a popup containing the dorm name and address.
// INSTALL
//   npm install leaflet @types/leaflet

import { useEffect, useRef } from "react";

interface AccommodationMapProps {
    latitude: number;
    longitude: number;
    name: string;
    address: string;
    type: string;
}

export default function AccommodationMap({
    latitude,
    longitude,
    name,
    address,
    type,
}: AccommodationMapProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    // Store the map instance
    const mapRef = useRef<any>(null);

    useEffect(() => {
        if (!containerRef.current || mapRef.current) return;

        // Dynamic import ensures leaflet only runs client-side
        import("leaflet").then((L) => {
            delete (L.Icon.Default.prototype as any)._getIconUrl;
            L.Icon.Default.mergeOptions({
                iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
                iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
                shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
            });

            // Custom maroon marker
            const maroonIcon = L.divIcon({
                className: "",
                html: `
          <div style="
            width: 32px;
            height: 32px;
            background: linear-gradient(180deg, #a84444 0%, #5c1a1a 100%);
            border: 2.5px solid #fff;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            box-shadow: 0 2px 8px rgba(0,0,0,0.28);
          "></div>
        `,
                iconSize: [32, 32],
                iconAnchor: [16, 32],
                popupAnchor: [0, -36],
            });

            // Initialize map
            const map = L.map(containerRef.current!, {
                center: [latitude, longitude],
                zoom: 16,
                zoomControl: true,
                scrollWheelZoom: true,
                attributionControl: true,
            });
            L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
                attribution:
                    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
                maxZoom: 19,
            }).addTo(map);

            // Marker
            const popupContent = `
        <div style="font-family: 'Poppins', sans-serif; min-width: 180px; padding: 2px 0;">
          <p style="font-weight: 700; font-size: 0.875rem; color: #1c1917; margin: 0 0 3px 0; line-height: 1.3;">${name}</p>
          <p style="font-size: 0.75rem; color: #78716c; margin: 0 0 3px 0; font-weight: 400;">${type}</p>
          <p style="font-size: 0.75rem; color: #57534e; margin: 0; font-weight: 300;">${address}</p>
        </div>
      `;

            L.marker([latitude, longitude], { icon: maroonIcon })
                .addTo(map)
                .bindPopup(popupContent, {
                    maxWidth: 260,
                    className: "nestup-popup",
                })
                .openPopup();

            mapRef.current = map;
        });
        return () => {
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return (
        <>
            <link
                rel="stylesheet"
                href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
                integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
                crossOrigin=""
            />
            <style>{`
        .nestup-popup .leaflet-popup-content-wrapper {
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
          padding: 0;
        }
        .nestup-popup .leaflet-popup-content {
          margin: 14px 16px;
        }
        .nestup-popup .leaflet-popup-tip-container {
          margin-top: -1px;
        }
        .leaflet-container {
          border-radius: 16px;
          font-family: 'Poppins', sans-serif;
        }
      `}</style>
            <div
                ref={containerRef}
                style={{
                    width: "100%",
                    height: "320px",
                    borderRadius: "16px",
                    border: "1px solid #d6d3d1",
                    overflow: "hidden",
                    // Prevent the map from being clipped by overflow:hidden on parent
                    zIndex: 0,
                    position: "relative",
                }}
                aria-label={`Map showing location of ${name}`}
                role="application"
            />
        </>
    );
}