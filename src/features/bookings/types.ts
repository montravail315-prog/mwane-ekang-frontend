
export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';

export interface Passenger {
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  seatNumber: string;
  luggageCount: number; // 0, 1, 2...
  isChild?: boolean;
}

export interface Booking {
  id: string;
  tripId: string;
  userId?: string; // Optionnel si invité
  passengers: Passenger[];
  totalPrice: number;
  status: BookingStatus;
  createdAt: string;
  qrCode?: string;
}

export interface Seat {
  id: string;
  number: string;
  isOccupied: boolean;
  isSelected: boolean;
  type: 'window' | 'aisle';
}
