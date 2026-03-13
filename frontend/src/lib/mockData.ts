// src/lib/mockData.ts
// Temporary mock data — replace with Supabase service calls later.

import { Accommodation } from "@/types/accommodation";

export const MOCK_ACCOMMODATIONS: Accommodation[] = [

    //  1. Sampaguita Dormitory 
    {
        id: "acc-001",
        name: "Sampaguita Dormitory",
        description:
            "A well-maintained dormitory just 5 minutes walk from the UPLB main gate. Offers spacious rooms with reliable WiFi, a shared kitchen, and 24/7 security. Popular among freshmen and scholars.\n\nThe building was renovated in 2022 and features modern facilities while maintaining an affordable monthly rate for students.",
        address: "Batong Malake, Los Baños, Laguna",
        city: "Los Baños",
        type: "Dormitory",
        max_occupants: 40,
        monthly_rate: 3500,
        rating: 4.8,
        review_count: 24,
        near_campus: true,
        distance_to_campus: "5 min walk",
        location_area: "Near Raymundo Gate",
        latitude: 14.1680,
        longitude: 121.2436,
        amenities: ["WiFi", "Kitchen", "Laundry", "Parking", "CCTV", "Study Room"],
        rules: [
            "No visitors past 10:00 PM",
            "No smoking inside the premises",
            "Quiet hours: 10 PM – 6 AM",
            "Keep common areas clean",
        ],
        images: [],
        rooms: [
            { id: "r-001", name: "Room 101", room_number: "101", capacity: 2, status: "available", monthly_rate: 3500, description: "Ground floor, near the common room." },
            { id: "r-002", name: "Room 102", room_number: "102", capacity: 2, status: "occupied", monthly_rate: 3500 },
            { id: "r-003", name: "Room 103", room_number: "103", capacity: 3, status: "available", monthly_rate: 4200, description: "Larger room with built-in cabinet." },
            { id: "r-004", name: "Room 104", room_number: "104", capacity: 1, status: "reserved", monthly_rate: 3000 },
            { id: "r-005", name: "Room 105", room_number: "105", capacity: 2, status: "available", monthly_rate: 3500 },
            { id: "r-006", name: "Room 106", room_number: "106", capacity: 4, status: "maintenance", monthly_rate: 5000, description: "Under renovation until end of month." },
        ],
        manager: { id: "u-001", full_name: "Maria Santos", avatar_url: null, created_at: "2022-06-01" },
    },

    //  2. Molave Boarding House
    {
        id: "acc-002",
        name: "Molave Boarding House",
        description:
            "Cozy boarding house near the UPLB College of Engineering. Ideal for upperclassmen who prefer a quieter, more independent living arrangement. All utilities included in the monthly rate.",
        address: "Crossing, Los Baños, Laguna",
        city: "Los Baños",
        type: "Boarding House",
        max_occupants: 12,
        monthly_rate: 4200,
        rating: 4.6,
        review_count: 11,
        near_campus: true,
        distance_to_campus: "8 min walk",
        location_area: "Near Main Gate / Vega Centre",
        latitude: 14.1656,
        longitude: 121.2412,
        amenities: ["WiFi", "Kitchen", "Water", "Electricity", "Laundry Area"],
        rules: [
            "Curfew at 11:00 PM on weekdays",
            "No pets allowed",
            "No cooking in rooms",
        ],
        images: [],
        rooms: [
            { id: "r-007", name: "Room A", room_number: "A", capacity: 1, status: "available", monthly_rate: 4200 },
            { id: "r-008", name: "Room B", room_number: "B", capacity: 2, status: "occupied", monthly_rate: 4200 },
            { id: "r-009", name: "Room C", room_number: "C", capacity: 1, status: "available", monthly_rate: 4200 },
        ],
        manager: { id: "u-002", full_name: "Jose Reyes", avatar_url: null, created_at: "2021-03-15" },
    },

    //  3. Acacia Residence Hall
    {
        id: "acc-003",
        name: "Acacia Residence Hall",
        description:
            "The largest student residence hall on-campus, managed directly by UPLB. Prioritizes scholars, varsity athletes, and students with special needs. Features a canteen, chapel, and recreation area.\n\nApplications are reviewed every semester. Priority is given to incoming freshmen from far provinces.",
        address: "UPLB Campus, College, Laguna",
        city: "College",
        type: "Residence Hall",
        max_occupants: 120,
        monthly_rate: 2800,
        rating: 4.5,
        review_count: 58,
        near_campus: true,
        distance_to_campus: "On UPLB Campus",
        location_area: "UPLB Campus",
        latitude: 14.1672,
        longitude: 121.2431,
        amenities: ["WiFi", "Canteen", "Chapel", "Recreation Room", "Study Hall", "CCTV", "Parking", "Laundry"],
        rules: [
            "Strictly no overnight visitors",
            "Uniform curfew at 10:00 PM",
            "No alcohol on premises",
            "Mandatory room inspection every Friday",
        ],
        images: [],
        rooms: [
            { id: "r-010", name: "Room 201", room_number: "201", capacity: 4, status: "occupied", monthly_rate: 2800 },
            { id: "r-011", name: "Room 202", room_number: "202", capacity: 4, status: "available", monthly_rate: 2800 },
            { id: "r-012", name: "Room 203", room_number: "203", capacity: 4, status: "available", monthly_rate: 2800 },
            { id: "r-013", name: "Room 204", room_number: "204", capacity: 4, status: "reserved", monthly_rate: 2800 },
        ],
        manager: { id: "u-003", full_name: "Ana Villanueva", avatar_url: null, created_at: "2020-08-01" },
    },

    //  4. Narra Apartelle
    {
        id: "acc-004",
        name: "Narra Apartelle",
        description:
            "Modern apartelle-style accommodation with private studio units. Each unit has its own bathroom, mini-kitchen, and air conditioning. Suited for graduate students and university staff.",
        address: "Anos, Los Baños, Laguna",
        city: "Los Baños",
        type: "Apartelle",
        max_occupants: 20,
        monthly_rate: 6500,
        rating: 4.9,
        review_count: 9,
        near_campus: false,
        distance_to_campus: "2.1 km · ~10 min by tricycle",
        location_area: "Anos, Los Baños",
        latitude: 14.1598,
        longitude: 121.2389,
        amenities: ["WiFi", "Private Bathroom", "Air Conditioning", "Mini Kitchen", "Parking", "Security"],
        rules: [
            "No subletting allowed",
            "Noise ordinance strictly enforced",
            "Monthly contract minimum",
        ],
        images: [],
        rooms: [
            { id: "r-014", name: "Unit 1A", room_number: "1A", capacity: 2, status: "available", monthly_rate: 6500, description: "Corner unit with street view." },
            { id: "r-015", name: "Unit 1B", room_number: "1B", capacity: 2, status: "available", monthly_rate: 6500 },
            { id: "r-016", name: "Unit 2A", room_number: "2A", capacity: 2, status: "occupied", monthly_rate: 6500 },
        ],
        manager: { id: "u-004", full_name: "Ramon Cruz", avatar_url: null, created_at: "2023-01-10" },
    },

    //  5. Ilang-Ilang Dormitory
    {
        id: "acc-005",
        name: "Ilang-Ilang Dormitory",
        description:
            "A budget-friendly dormitory located along the main road in Pili Drive, within walking distance of the UPLB College of Arts and Sciences. Clean and well-ventilated rooms perfect for students on a tight budget.\n\nOwned and operated by a UPLB alumna who personally ensures the welfare of all residents.",
        address: "Pili Drive, Los Baños, Laguna",
        city: "Los Baños",
        type: "Dormitory",
        max_occupants: 30,
        monthly_rate: 2500,
        rating: 4.3,
        review_count: 37,
        near_campus: true,
        distance_to_campus: "6 min walk",
        location_area: "Batong Malake, Los Baños",
        latitude: 14.1663,
        longitude: 121.2458,
        amenities: ["WiFi", "Laundry", "CCTV", "Water", "Electricity"],
        rules: [
            "Curfew at 10:00 PM daily",
            "No loud music after 9:00 PM",
            "No male visitors in female rooms",
            "Room deposit required upon move-in",
        ],
        images: [],
        rooms: [
            { id: "r-017", name: "Room 01", room_number: "01", capacity: 3, status: "available", monthly_rate: 2500 },
            { id: "r-018", name: "Room 02", room_number: "02", capacity: 3, status: "occupied", monthly_rate: 2500 },
            { id: "r-019", name: "Room 03", room_number: "03", capacity: 3, status: "available", monthly_rate: 2500 },
            { id: "r-020", name: "Room 04", room_number: "04", capacity: 2, status: "available", monthly_rate: 2200 },
            { id: "r-021", name: "Room 05", room_number: "05", capacity: 4, status: "maintenance", monthly_rate: 3000 },
        ],
        manager: { id: "u-005", full_name: "Luisa Mendoza", avatar_url: null, created_at: "2019-05-20" },
    },

    //  6. Kamagong Boarding House 
    {
        id: "acc-006",
        name: "Kamagong Boarding House",
        description:
            "Homey boarding house run by a local family in Anos. Residents enjoy home-cooked meals available as an add-on, a garden area, and a relaxed house atmosphere. Best for students who value a family-like environment.",
        address: "Anos, Los Baños, Laguna",
        city: "Los Baños",
        type: "Boarding House",
        max_occupants: 8,
        monthly_rate: 3800,
        rating: 4.7,
        review_count: 15,
        near_campus: false,
        distance_to_campus: "1.8 km · ~8 min by tricycle",
        location_area: "Anos, Los Baños",
        latitude: 14.1612,
        longitude: 121.2401,
        amenities: ["WiFi", "Kitchen", "Laundry Area", "Water", "Electricity", "Parking"],
        rules: [
            "Strictly no overnight visitors",
            "Return keys before 11:00 PM",
            "No smoking on all areas",
            "Respect the garden and common areas",
        ],
        images: [],
        rooms: [
            { id: "r-022", name: "Room 1", room_number: "1", capacity: 1, status: "available", monthly_rate: 3800, description: "Private room with garden view." },
            { id: "r-023", name: "Room 2", room_number: "2", capacity: 2, status: "occupied", monthly_rate: 3800 },
            { id: "r-024", name: "Room 3", room_number: "3", capacity: 1, status: "reserved", monthly_rate: 3800 },
        ],
        manager: { id: "u-006", full_name: "Teresita Bautista", avatar_url: null, created_at: "2018-11-01" },
    },

    //  7. Emerald Dormitories
    {
        id: "acc-007",
        name: "Emerald Dormitories",
        description:
            "Premium dormitory complex offering single, double, and quad rooms. Features a rooftop study area, high-speed fiber internet, and 24-hour CCTV monitoring. Highly rated for cleanliness and security.\n\nLocated just 2 minutes from the UPLB gate and across from a convenience store.",
        address: "Raymundo Avenue, Los Baños, Laguna",
        city: "Los Baños",
        type: "Dormitory",
        max_occupants: 60,
        monthly_rate: 4800,
        rating: 4.7,
        review_count: 43,
        near_campus: true,
        distance_to_campus: "2 min walk",
        location_area: "Near Raymundo Gate",
        latitude: 14.1688,
        longitude: 121.2442,
        amenities: ["WiFi", "Study Room", "CCTV", "Security", "Laundry", "Parking", "Water", "Electricity"],
        rules: [
            "Visitor log required at front desk",
            "No cooking in rooms — shared kitchen only",
            "Quiet hours strictly 10 PM – 7 AM",
            "Pets not allowed",
        ],
        images: [],
        rooms: [
            { id: "r-025", name: "Single 1A", room_number: "1A", capacity: 1, status: "available", monthly_rate: 4800, description: "Single occupancy with a study desk." },
            { id: "r-026", name: "Single 1B", room_number: "1B", capacity: 1, status: "occupied", monthly_rate: 4800 },
            { id: "r-027", name: "Double 2A", room_number: "2A", capacity: 2, status: "available", monthly_rate: 4200, description: "Double room, second floor." },
            { id: "r-028", name: "Double 2B", room_number: "2B", capacity: 2, status: "available", monthly_rate: 4200 },
            { id: "r-029", name: "Quad 3A", room_number: "3A", capacity: 4, status: "occupied", monthly_rate: 3500 },
            { id: "r-030", name: "Quad 3B", room_number: "3B", capacity: 4, status: "maintenance", monthly_rate: 3500, description: "Repainting in progress." },
        ],
        manager: { id: "u-007", full_name: "Eduardo Flores", avatar_url: null, created_at: "2021-09-01" },
    },

    //  8. Grove Suites
    {
        id: "acc-008",
        name: "Grove Suites",
        description:
            "Fully furnished apartelle units designed for long-term student stays. Each suite has a dedicated workspace, queen-size bed, en-suite bathroom, and kitchen alcove. Perfect for graduate students, thesis writers, or student assistants.\n\nFree weekly housekeeping service included.",
        address: "Grove Street, Los Baños, Laguna",
        city: "Los Baños",
        type: "Apartelle",
        max_occupants: 16,
        monthly_rate: 7500,
        rating: 4.8,
        review_count: 6,
        near_campus: true,
        distance_to_campus: "10 min walk",
        location_area: "Near Main Gate / Vega Centre",
        latitude: 14.1645,
        longitude: 121.2420,
        amenities: ["WiFi", "Private Bathroom", "Air Conditioning", "Mini Kitchen", "Security", "CCTV", "Parking"],
        rules: [
            "No subletting",
            "1-month advance + 1-month deposit required",
            "No loud gatherings after 9:00 PM",
        ],
        images: [],
        rooms: [
            { id: "r-031", name: "Suite 101", room_number: "101", capacity: 2, status: "available", monthly_rate: 7500, description: "Ground floor, accessible unit." },
            { id: "r-032", name: "Suite 102", room_number: "102", capacity: 2, status: "available", monthly_rate: 7500 },
            { id: "r-033", name: "Suite 201", room_number: "201", capacity: 2, status: "occupied", monthly_rate: 7500 },
            { id: "r-034", name: "Suite 202", room_number: "202", capacity: 2, status: "reserved", monthly_rate: 7500 },
        ],
        manager: { id: "u-008", full_name: "Patricia Gomez", avatar_url: null, created_at: "2023-06-15" },
    },

    //  9. Mahogany Residence Hall 
    {
        id: "acc-009",
        name: "Mahogany Residence Hall",
        description:
            "A mid-sized on-campus residence hall catering to female students. Managed by a house parent who lives on the premises. Safe, clean, and highly supervised environment ideal for first-year students adjusting to campus life.",
        address: "UPLB Campus Road, College, Laguna",
        city: "College",
        type: "Residence Hall",
        max_occupants: 50,
        monthly_rate: 3000,
        rating: 4.4,
        review_count: 29,
        near_campus: true,
        distance_to_campus: "On UPLB Campus",
        location_area: "UPLB Campus",
        latitude: 14.1668,
        longitude: 121.2447,
        amenities: ["WiFi", "Study Hall", "Laundry", "CCTV", "Water", "Electricity", "Chapel"],
        rules: [
            "For female residents only",
            "Curfew at 9:30 PM Sunday–Thursday, 11:00 PM Friday–Saturday",
            "Visitor common room only — no male visitors above ground floor",
            "Monthly medical check-in required",
        ],
        images: [],
        rooms: [
            { id: "r-035", name: "Room 101", room_number: "101", capacity: 4, status: "available", monthly_rate: 3000 },
            { id: "r-036", name: "Room 102", room_number: "102", capacity: 4, status: "occupied", monthly_rate: 3000 },
            { id: "r-037", name: "Room 103", room_number: "103", capacity: 4, status: "occupied", monthly_rate: 3000 },
            { id: "r-038", name: "Room 201", room_number: "201", capacity: 3, status: "available", monthly_rate: 2800, description: "Slightly smaller, quieter second floor." },
            { id: "r-039", name: "Room 202", room_number: "202", capacity: 3, status: "reserved", monthly_rate: 2800 },
        ],
        manager: { id: "u-009", full_name: "Corazon Dela Cruz", avatar_url: null, created_at: "2017-07-01" },
    },

    //  10. Rosal Pension House 
    {
        id: "acc-010",
        name: "Rosal Pension House",
        description:
            "A charming pension house-style accommodation located along the scenic lakeside road. Offers both single and shared rooms with a great view of Laguna de Bay. Known for its quiet environment and welcoming owner-manager.\n\nSuitable for students, visiting faculty, and short-term researchers.",
        address: "Lakeside Road, Los Baños, Laguna",
        city: "Los Baños",
        type: "Boarding House",
        max_occupants: 18,
        monthly_rate: 4500,
        rating: 4.6,
        review_count: 20,
        near_campus: false,
        distance_to_campus: "3.5 km · ~15 min by jeepney",
        location_area: "Lakeside, Los Baños",
        latitude: 14.1555,
        longitude: 121.2350,
        amenities: ["WiFi", "Kitchen", "Water", "Electricity", "Parking", "Security"],
        rules: [
            "No corkage fee for personal cooking",
            "Quiet hours: 10 PM – 7 AM",
            "Weekly room cleaning by tenant",
            "No pets",
        ],
        images: [],
        rooms: [
            { id: "r-040", name: "Lake Room 1", room_number: "L1", capacity: 1, status: "available", monthly_rate: 5000, description: "Lake-facing window, premium single." },
            { id: "r-041", name: "Lake Room 2", room_number: "L2", capacity: 1, status: "occupied", monthly_rate: 5000, description: "Lake-facing window, premium single." },
            { id: "r-042", name: "Standard 1", room_number: "S1", capacity: 2, status: "available", monthly_rate: 4500 },
            { id: "r-043", name: "Standard 2", room_number: "S2", capacity: 2, status: "available", monthly_rate: 4500 },
            { id: "r-044", name: "Standard 3", room_number: "S3", capacity: 2, status: "occupied", monthly_rate: 4500 },
            { id: "r-045", name: "Bunk Room", room_number: "B1", capacity: 4, status: "available", monthly_rate: 3500, description: "Budget bunk-bed room for 4." },
        ],
        manager: { id: "u-010", full_name: "Gilbert Navarro", avatar_url: null, created_at: "2020-02-14" },
    },

    //  11. Balete Transient House 
    {
        id: "acc-011",
        name: "Balete Transient House",
        description:
            "Affordable transient-style boarding house located in Calamba, about 20 minutes from UPLB by jeepney. A good option for students who prefer a more urban setting or commute from Calamba.\n\nFully air-conditioned rooms, fast internet, and a full kitchen shared among tenants.",
        address: "Brgy. Parian, Calamba City, Laguna",
        city: "Calamba",
        type: "Boarding House",
        max_occupants: 14,
        monthly_rate: 3200,
        rating: 4.2,
        review_count: 8,
        near_campus: false,
        distance_to_campus: "~20 min by jeepney",
        location_area: "Calamba City",
        latitude: 14.2118,
        longitude: 121.1653,
        amenities: ["WiFi", "Air Conditioning", "Kitchen", "Water", "Electricity", "Parking"],
        rules: [
            "No overnight visitors",
            "Utility bill split equally among tenants",
            "Weekly common area cleaning rotation",
        ],
        images: [],
        rooms: [
            { id: "r-046", name: "Room 1", room_number: "1", capacity: 2, status: "available", monthly_rate: 3200 },
            { id: "r-047", name: "Room 2", room_number: "2", capacity: 2, status: "available", monthly_rate: 3200 },
            { id: "r-048", name: "Room 3", room_number: "3", capacity: 3, status: "occupied", monthly_rate: 3800 },
            { id: "r-049", name: "Room 4", room_number: "4", capacity: 1, status: "available", monthly_rate: 2800 },
        ],
        manager: { id: "u-011", full_name: "Renato Aguilar", avatar_url: null, created_at: "2022-03-01" },
    },

    // 12. Sampaga Residences
    {
        id: "acc-012",
        name: "Sampaga Residences",
        description:
            "A modern dormitory-style building in Bay, Laguna, roughly 7 km from UPLB. Newly built in 2024 with premium finishes, individual lockers, a rooftop lounge, and a co-working space ideal for students with flexible schedules.",
        address: "National Highway, Bay, Laguna",
        city: "Bay",
        type: "Dormitory",
        max_occupants: 45,
        monthly_rate: 4000,
        rating: 4.5,
        review_count: 5,
        near_campus: false,
        distance_to_campus: "7 km · ~25 min by bus",
        location_area: "Bay, Laguna",
        latitude: 14.1823,
        longitude: 121.2891,
        amenities: ["WiFi", "Air Conditioning", "Study Room", "Laundry", "CCTV", "Security", "Parking"],
        rules: [
            "Curfew at 11:00 PM daily",
            "No smoking anywhere on the property",
            "ID required for all visitors",
        ],
        images: [],
        rooms: [
            { id: "r-050", name: "Room A101", room_number: "A101", capacity: 1, status: "available", monthly_rate: 4500, description: "Premium single, rooftop access." },
            { id: "r-051", name: "Room A102", room_number: "A102", capacity: 2, status: "available", monthly_rate: 4000 },
            { id: "r-052", name: "Room A103", room_number: "A103", capacity: 2, status: "occupied", monthly_rate: 4000 },
            { id: "r-053", name: "Room B101", room_number: "B101", capacity: 3, status: "available", monthly_rate: 3500 },
            { id: "r-054", name: "Room B102", room_number: "B102", capacity: 3, status: "maintenance", monthly_rate: 3500, description: "AC unit under repair." },
            { id: "r-055", name: "Room C101", room_number: "C101", capacity: 4, status: "available", monthly_rate: 3200 },
        ],
        manager: { id: "u-012", full_name: "Maricel Tan", avatar_url: null, created_at: "2024-01-15" },
    },
];
export const SEARCH_SUGGESTIONS: string[] = [
    ...new Set(MOCK_ACCOMMODATIONS.map((a) => a.location_area)),
];

export function getMockAccommodationById(id: string): Accommodation | null {
    return MOCK_ACCOMMODATIONS.find((a) => a.id === id) ?? null;
}

export function getMockAccommodationsByType(type: string): Accommodation[] {
    if (type === "All") return MOCK_ACCOMMODATIONS;
    return MOCK_ACCOMMODATIONS.filter((a) => a.type === type);
}

export function searchMockAccommodations(query: string): Accommodation[] {
    const q = query.toLowerCase().trim();
    if (!q) return MOCK_ACCOMMODATIONS;
    return MOCK_ACCOMMODATIONS.filter(
        (a) =>
            a.name.toLowerCase().includes(q) ||
            a.address.toLowerCase().includes(q) ||
            a.city.toLowerCase().includes(q) ||
            a.type.toLowerCase().includes(q) ||
            a.location_area.toLowerCase().includes(q)
    );
}