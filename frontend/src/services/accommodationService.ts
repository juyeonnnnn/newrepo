export interface Accommodation {
  id: string;
  name: string;
  location: string;
  capacity: string;
  status: 'Active' | 'Under Renovation' | 'Full' | 'Inactive' | 'Draft';
}

export const getAllAccommodations = async (): Promise<Accommodation[]> => {
  // Mock data matching the UI screenshot requirements
  return [
    {
      id: '1',
      name: 'Apple Place',
      location: 'Anos, Los Baños, Laguna',
      capacity: '82% Full',
      status: 'Active',
    },
    {
      id: '2',
      name: 'Banana House',
      location: 'Batong Malake, Los Baños',
      capacity: '45% Full',
      status: 'Active',
    },
    {
      id: '3',
      name: 'Cherry Dorm',
      location: 'College, Laguna',
      capacity: '95% Full',
      status: 'Active',
    },
    {
      id: '4',
      name: 'New Dorm (Untitled)',
      location: '—',
      capacity: '—',
      status: 'Draft',
    }
  ];
};

export const getAccommodationById = async (id: string): Promise<any> => {
  // Mock data for a single accommodation to populate the wizard
  return {
    id: id,
    name: 'Cleonks Residences',
    description: 'A premium student dormitory located near UPLB gate, offering a safe and comfortable environment for students.',
    status: 'Active',
    gender: 'Coed',
    location: 'Sacay Subdivision, UPLB',
    isPinned: true,
    amenities: ['Wi-Fi', 'Aircon', 'Laundry', 'Study Hall'],
    rules: ['No Curfew', 'No Smoking', 'No Pets'],
    landmarks: ['UPLB Gate', '7-Eleven Agapita'],
    dormImages: [
      "https://images.unsplash.com/photo-1555854817-5b2260d5bc66?auto=format&fit=crop&q=80&w=400",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=400"
    ],
    roomGalleries: [
      { type: 'Solo Room', images: ["https://images.unsplash.com/photo-1629831999902-3c32e987f2ff?auto=format&fit=crop&q=80&w=400"] },
      { type: 'Shared (2 pax)', images: ["https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=400"] }
    ],
    rooms: [
      { id: 'r1', name: 'Room 101', price: 5000, capacity: 1, status: 'Available' },
      { id: 'r2', name: 'Room 102', price: 3500, capacity: 2, status: 'Occupied' },
      { id: 'r3', name: 'Room 103', price: 5000, capacity: 1, status: 'Maintenance' },
    ],
    idDocument: 'id-card.jpg',
    verificationDocument: 'permit.pdf',
  };
};
