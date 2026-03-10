// src/components/ui/AmenityList.jsx
// Server Component

const AMENITY_ICONS = {
    wifi: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
        </svg>
    ),
    kitchen: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
    ),
    parking: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7v10m0-10h5a3 3 0 010 6H8m0-6v6" />
        </svg>
    ),
    laundry: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 4a4 4 0 100-8 4 4 0 000 8z" />
        </svg>
    ),
    default: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
        </svg>
    ),
};

export default function AmenityList({ amenities = [] }) {
    return (
        <div className="grid grid-cols-2 gap-4">
            {amenities.map((amenity, i) => {
                const key = typeof amenity === "string" ? amenity.toLowerCase() : amenity.name?.toLowerCase();
                const label = typeof amenity === "string" ? amenity : amenity.name;
                const icon = AMENITY_ICONS[key] ?? AMENITY_ICONS.default;

                return (
                    <div key={i} className="flex items-center gap-3 text-stone-700 text-sm">
                        <span className="text-stone-500">{icon}</span>
                        <span>{label}</span>
                    </div>
                );
            })}
        </div>
    );
}