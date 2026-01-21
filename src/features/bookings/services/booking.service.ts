import { Booking, Passenger } from '../types';

// Simulation de délai
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock des sièges occupés pour un trajet donné
const getMockOccupiedSeats = (tripId: string): string[] => {
  // Simule des sièges aléatoirement occupés (ex: 1A, 2B, 5C...)
  // Pour la démo, on utilise un générateur pseudo-aléatoire basé sur l'ID du trajet
  const occupied: string[] = [];
  const totalSeats = 50; 
  // On remplit ~30% des sièges
  for (let i = 1; i <= totalSeats; i++) {
    if (Math.random() > 0.7) { 
      occupied.push(String(i)); 
    }
  }
  return occupied;
};

export const bookingService = {
  // Récupérer les sièges occupés pour un trajet
  getOccupiedSeats: async (tripId: string): Promise<string[]> => {
    await delay(500);
    return getMockOccupiedSeats(tripId);
  },

  // Créer une réservation
  create: async (tripId: string, passengers: Passenger[], totalPrice: number): Promise<Booking> => {
    await delay(1500); // Simulation traitement paiement/création
    
    return {
      id: 'bk-' + Math.random().toString(36).substr(2, 9),
      tripId,
      passengers,
      totalPrice,
      status: 'CONFIRMED',
      createdAt: new Date().toISOString(),
      qrCode: 'mock-qr-code-data-' + Date.now(),
    };
  }
};
