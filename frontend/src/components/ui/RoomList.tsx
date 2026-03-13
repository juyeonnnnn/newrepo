// src/components/ui/RoomList.tsx
// Server Component

import Link from "next/link";
import { Room } from "@/types/accommodation";

const STATUS_STYLES: Record<string, string> = {
    available: "bg-emerald-100 text-emerald-700",
    occupied: "bg-red-100 text-red-600",
    reserved: "bg-amber-100 text-amber-700",
    maintenance: "bg-stone-100 text-stone-500",
};

interface RoomListProps {
    rooms?: Room[];
}

export default function RoomList({ rooms = [] }: RoomListProps) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {rooms.map((room) => (
                <Link
                    key={room.id}
                    href={`/dashboard/rooms/${room.id}`}
                    className="group block border border-stone-200 rounded-xl p-4 hover:border-emerald-400 hover:shadow-sm transition-all"
                >
                    <div className="flex items-start justify-between mb-2">
                        <p className="font-semibold text-stone-800 group-hover:text-emerald-700 transition-colors">
                            {room.name || `Room ${room.room_number}`}
                        </p>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${STATUS_STYLES[room.status] ?? STATUS_STYLES.available}`}>
                            {room.status ?? "available"}
                        </span>
                    </div>
                    <div className="flex gap-3 text-sm text-stone-500">
                        {room.capacity && <span>{room.capacity} pax</span>}
                        {room.monthly_rate && (
                            <span className="font-medium text-stone-700">
                                ₱{Number(room.monthly_rate).toLocaleString()}/mo
                            </span>
                        )}
                    </div>
                    {room.description && (
                        <p className="mt-2 text-xs text-stone-400 line-clamp-2">{room.description}</p>
                    )}
                </Link>
            ))}
        </div>
    );
}