export type TripStatus = 'SCHEDULED' | 'BOARDING' | 'ON_ROAD' | 'COMPLETED' | 'CANCELLED';

export interface Station {
  id: string;
  name: string;
  city: string;
}

export interface Trip {
  id: string;
  departureStation: Station;
  arrivalStation: Station;
  departureTime: string; // ISO String
  arrivalTime: string; // ISO String
  price: number;
  seatsAvailable: number;
  totalSeats: number;
  busCompany: string;
  busNumber: string;
  status: TripStatus;
  amenities?: string[]; // ex: ['Wifi', 'AC', 'USB']
}

export interface TripSearchFilters {
  departureCity?: string;
  arrivalCity?: string;
  date?: string; // YYYY-MM-DD
}
