export interface StatData {
  label: string;
  value: string | number;
  subValue?: string;
  type: 'occupancy' | 'pending';
}

export interface Applicant {
  id: string;
  name: string;
  email: string;
  dateApplied: string;
  appliedFor: string[];
  property?: string;
}

export interface MaintenanceTask {
  id: string;
  room: string;
  issue: string;
  dateReported: string;
  scheduledOn: string;
}

export interface ScheduleEvent {
  id: string;
  title: string;
  time: string;
  type: 'cleaning' | 'move-in' | 'move-out' | 'maintenance';
}

export const getDashboardStats = async (): Promise<StatData[]> => {
  return [
    {
      label: 'Total Occupancy',
      value: '82%',
      subValue: '142 occupied, 20 available',
      type: 'occupancy',
    },
    {
      label: 'Pending Applicants',
      value: 10,
      type: 'pending',
    },
  ];
};

export const getRecentApplicants = async (): Promise<Applicant[]> => {
  return [
    {
      id: '1',
      name: 'John Doe',
      email: 'jdoe@up.edu.ph',
      dateApplied: 'March 5, 2026',
      appliedFor: ['Solo', 'Duo', 'Trio'],
      property: 'Apple Place',
    },
    {
      id: '2',
      name: 'Maria Santos',
      email: 'msantos@up.edu.ph',
      dateApplied: 'March 9, 2026',
      appliedFor: ['Duo'],
      property: 'Banana House',
    },
    {
      id: '3',
      name: 'Juan Dela Cruz',
      email: 'jdc@up.edu.ph',
      dateApplied: 'March 10, 2026',
      appliedFor: ['Solo'],
      property: 'Cherry Dorm',
    },
  ];
};

export const getMaintenanceTasks = async (): Promise<MaintenanceTask[]> => {
  return [
    {
      id: '1',
      room: 'Room 10',
      issue: 'Water Leak',
      dateReported: 'March 5, 2026',
      scheduledOn: 'March 10, 2026',
    },
    {
      id: '2',
      room: 'Room 11',
      issue: 'Cleaning for CR',
      dateReported: 'March 5, 2026',
      scheduledOn: 'March 10, 2026',
    },
    {
      id: '3',
      room: 'Room 11',
      issue: 'Cleaning for CR',
      dateReported: 'March 5, 2026',
      scheduledOn: 'March 10, 2026',
    },
  ];
};

export const getTodaySchedule = async (): Promise<ScheduleEvent[]> => {
  return [
    {
      id: '1',
      title: 'Room 15 Cleaning',
      time: '9:00 AM',
      type: 'cleaning',
    },
    {
      id: '2',
      title: 'Maria Move-in',
      time: '10:00 AM',
      type: 'move-in',
    },
    {
      id: '3',
      title: 'Jacob Move-out',
      time: '10:30 AM',
      type: 'move-out',
    },
    {
      id: '4',
      title: 'Room 10 Maintenance',
      time: '10:30 AM',
      type: 'maintenance',
    },
  ];
};
