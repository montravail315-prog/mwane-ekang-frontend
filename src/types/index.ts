import { Parcel } from '@/features/parcels/types';

export type Role = 'CLIENT' | 'AGENT' | 'CHAUFFEUR' | 'CONTROLEUR' | 'ADMIN';

export { type Parcel };

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  phone?: string;
  avatar?: string;
}

export interface Trip {
  id: string;
  origin: string;
  destination: string;
  departureDate: string;
  departureTime: string;
  price: number;
  availableSeats: number;
  totalSeats: number;
  busNumber?: string;
  status: 'SCHEDULED' | 'EN_ROUTE' | 'COMPLETED' | 'CANCELLED';
}

export interface Booking {
  id: string;
  tripId: string;
  userId: string;
  seatNumber: string;
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  createdAt: string;
  totalPrice: number;
  qrCode?: string;
}
