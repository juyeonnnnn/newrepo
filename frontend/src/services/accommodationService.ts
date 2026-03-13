export interface Accommodation {
  id: string;
  name: string;
  location: string;
  capacity: string;
  status: 'Active' | 'Under Renovation' | 'Full' | 'Inactive' | 'Draft';
}

export const getAccommodations = async (): Promise<Accommodation[]> => {
  // Mock data matching the UI screenshot requirements
  return [
    {
      id: '1',
      name: 'Cleonks Residences',
      location: 'Sacay Subdivision, UPLB',
      capacity: '100% Full',
      status: 'Active',
    },
    {
      id: '2',
      name: 'Cinnamon Residences',
      location: 'Agapita, Los Baños',
      capacity: '27% Full',
      status: 'Under Renovation',
    },
    {
      id: '3',
      name: 'Green View Dorm',
      location: 'Batong Malake, Los Baños',
      capacity: '85% Full',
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
