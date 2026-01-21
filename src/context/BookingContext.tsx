'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Trip } from '@/types';

interface Passenger {
  firstName: string;
  lastName: string;
  phone: string;
}

interface BookingState {
  trip: Trip | null;
  selectedSeats: string[];
  passengers: Passenger[];
  hasLuggage: boolean;
  totalPrice: number;
  currentStep: number;
}

interface BookingContextType {
  booking: BookingState;
  setTrip: (trip: Trip) => void;
  setSeats: (seats: string[]) => void;
  updatePassenger: (index: number, data: Passenger) => void;
  setLuggage: (hasLuggage: boolean) => void;
  nextStep: () => void;
  prevStep: () => void;
  resetBooking: () => void;
}

const STORAGE_KEY = 'me_booking_draft';

const initialState: BookingState = {
  trip: null,
  selectedSeats: [],
  passengers: [],
  hasLuggage: false,
  totalPrice: 0,
  currentStep: 1,
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [booking, setBooking] = useState<BookingState>(initialState);

  // Charger depuis le localStorage au montage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setTimeout(() => {
        try {
          const parsed = JSON.parse(saved);
          setBooking(parsed);
        } catch {
          console.error('Failed to load booking draft');
        }
      }, 0);
    }
  }, []);

  // Sauvegarder dans le localStorage à chaque changement
  useEffect(() => {
    if (booking.trip) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(booking));
    }
  }, [booking]);

  const setTrip = (trip: Trip) => {
    setBooking({ 
      ...initialState, 
      trip, 
      totalPrice: trip.price 
    });
  };

  const setSeats = (selectedSeats: string[]) => {
    setBooking(prev => ({ 
      ...prev, 
      selectedSeats,
      totalPrice: (prev.trip?.price || 0) * selectedSeats.length
    }));
  };

  const updatePassenger = (index: number, data: Passenger) => {
    setBooking(prev => {
      const newPassengers = [...prev.passengers];
      newPassengers[index] = data;
      return { ...prev, passengers: newPassengers };
    });
  };

  const setLuggage = (hasLuggage: boolean) => {
    setBooking(prev => ({ 
      ...prev, 
      hasLuggage,
      totalPrice: prev.totalPrice + (hasLuggage ? 2000 : 0) // Exemple de supplément
    }));
  };

  const nextStep = () => setBooking(prev => ({ ...prev, currentStep: prev.currentStep + 1 }));
  const prevStep = () => setBooking(prev => ({ ...prev, currentStep: Math.max(1, prev.currentStep - 1) }));

  const resetBooking = () => {
    setBooking(initialState);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <BookingContext.Provider value={{ 
      booking, 
      setTrip, 
      setSeats, 
      updatePassenger, 
      setLuggage, 
      nextStep, 
      prevStep, 
      resetBooking 
    }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}
