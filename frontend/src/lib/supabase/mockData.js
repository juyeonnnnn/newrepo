// src/lib/mockData.js
// Temporary mock data — replace with Supabase service calls later

export const MOCK_ACCOMMODATIONS = [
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
        amenities: ["WiFi", "Kitchen", "Laundry", "Parking", "CCTV", "Study Room"],
        rules: [
            "No visitors past 10:00 PM",
            "No smoking inside the premises",
            "Quiet hours: 10 PM – 6 AM",
            "Keep common areas clean",
        ],
        images: [],
        rooms: [
            { id: "r-001", name: "Room 101", capacity: 2, status: "available", monthly_rate: 3500 },
            { id: "r-002", name: "Room 102", capacity: 2, status: "occupied", monthly_rate: 3500 },
            { id: "r-003", name: "Room 103", capacity: 3, status: "available", monthly_rate: 4200 },
            { id: "r-004", name: "Room 104", capacity: 1, status: "reserved", monthly_rate: 3000 },
            { id: "r-005", name: "Room 105", capacity: 2, status: "available", monthly_rate: 3500 },
            { id: "r-006", name: "Room 106", capacity: 4, status: "maintenance", monthly_rate: 5000 },
        ],
        manager: { id: "u-001", full_name: "Maria Santos", avatar_url: null, created_at: "2022-06-01" },
    },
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
        amenities: ["WiFi", "Kitchen", "Water", "Electricity", "Laundry Area"],
        rules: [
            "Curfew at 11:00 PM on weekdays",
            "No pets allowed",
            "No cooking in rooms",
        ],
        images: [],
        rooms: [
            { id: "r-007", name: "Room A", capacity: 1, status: "available", monthly_rate: 4200 },
            { id: "r-008", name: "Room B", capacity: 2, status: "occupied", monthly_rate: 4200 },
            { id: "r-009", name: "Room C", capacity: 1, status: "available", monthly_rate: 4200 },
        ],
        manager: { id: "u-002", full_name: "Jose Reyes", avatar_url: null, created_at: "2021-03-15" },
    },
    {
        id: "acc-003",
        name: "Acacia Residence Hall",
        description:
            "The largest student residence hall on-campus, managed directly by UPLB. Prioritizes scholars, varsity athletes, and students with special needs. Features a canteen, chapel, and recreation area.",
        address: "UPLB Campus, College, Laguna",
        city: "College",
        type: "Residence Hall",
        max_occupants: 120,
        monthly_rate: 2800,
        rating: 4.5,
        review_count: 58,
        amenities: ["WiFi", "Canteen", "Chapel", "Recreation Room", "Study Hall", "CCTV", "Parking", "Laundry"],
        rules: [
            "Strictly no overnight visitors",
            "Uniform curfew at 10:00 PM",
            "No alcohol on premises",
            "Mandatory room inspection every Friday",
        ],
        images: [],
        rooms: [
            { id: "r-010", name: "Room 201", capacity: 4, status: "occupied", monthly_rate: 2800 },
            { id: "r-011", name: "Room 202", capacity: 4, status: "available", monthly_rate: 2800 },
            { id: "r-012", name: "Room 203", capacity: 4, status: "available", monthly_rate: 2800 },
            { id: "r-013", name: "Room 204", capacity: 4, status: "reserved", monthly_rate: 2800 },
        ],
        manager: { id: "u-003", full_name: "Ana Villanueva", avatar_url: null, created_at: "2020-08-01" },
    },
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
        amenities: ["WiFi", "Private Bathroom", "Air Conditioning", "Mini Kitchen", "Parking", "Security"],
        rules: [
            "No subletting allowed",
            "Noise ordinance strictly enforced",
            "Monthly contract minimum",
        ],
        images: [],
        rooms: [
            { id: "r-014", name: "Unit 1A", capacity: 2, status: "available", monthly_rate: 6500 },
            { id: "r-015", name: "Unit 1B", capacity: 2, status: "available", monthly_rate: 6500 },
            { id: "r-016", name: "Unit 2A", capacity: 2, status: "occupied", monthly_rate: 6500 },
        ],
        manager: { id: "u-004", full_name: "Ramon Cruz", avatar_url: null, created_at: "2023-01-10" },
    },
];

export function getMockAccommodationById(id) {
    return MOCK_ACCOMMODATIONS.find((a) => a.id === id) ?? null;
}