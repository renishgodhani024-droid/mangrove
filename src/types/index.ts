export type IncidentCategory = 'Illegal Cutting' | 'Pollution/Dumping' | 'Land Reclamation' | 'Other';

export type IncidentStatus = 'Pending' | 'Verified' | 'Resolved';

export type Incident = {
  id: string;
  category: IncidentCategory;
  description: string;
  location: {
    lat: number;
    lng: number;
  };
  status: IncidentStatus;
  photoUrl: string;
  reporter: string;
  timestamp: Date;
};

export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  points: number;
};
