// src/types/accommodation.ts

export interface Room {
    id: string;
    name: string;
    room_number?: string;
    capacity?: number;
    status: "available" | "occupied" | "reserved" | "maintenance";
    monthly_rate?: number;
    description?: string;
}

export interface Manager {
    id: string;
    full_name: string;
    avatar_url: string | null;
    created_at: string;
}

export interface Accommodation {
    id: string;
    name: string;
    description?: string;
    address: string;
    city: string;
    type: string;
    max_occupants?: number;
    monthly_rate: number;
    rating?: number;
    review_count?: number;
    amenities: string[];
    rules: string[];
    images: string[];
    rooms: Room[];
    manager: Manager;
    // Location drtails for map and filtering
    near_campus: boolean;
    distance_to_campus: string;
    location_area: string;
    latitude: number;
    longitude: number;
}