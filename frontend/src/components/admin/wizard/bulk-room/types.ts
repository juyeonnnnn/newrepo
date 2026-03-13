export interface Room {
  id: string; 
  name: string;
  price: number;
  capacity: number;
  status: string;
}

export const getRoomTypeName = (capacity: number) => {
  if (capacity === 1) return 'Solo';
  if (capacity === 2) return 'Duo';
  if (capacity === 3) return 'Trio';
  if (capacity === 4) return 'Quad';
  return `${capacity} Person`;
};
