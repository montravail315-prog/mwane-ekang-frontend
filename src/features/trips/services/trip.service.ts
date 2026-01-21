import { Trip, TripSearchFilters, Station } from '../types';

// Données fictives : Villes du Gabon
const STATIONS: Station[] = [
  { id: 'lbv', name: 'Gare Routière Libreville', city: 'Libreville' },
  { id: 'pog', name: 'Gare Port-Gentil', city: 'Port-Gentil' },
  { id: 'fcv', name: 'Gare Franceville', city: 'Franceville' },
  { id: 'oym', name: 'Gare Oyem', city: 'Oyem' },
  { id: 'btm', name: 'Gare Bitam', city: 'Bitam' },
  { id: 'lam', name: 'Gare Lambaréné', city: 'Lambaréné' },
  { id: 'mou', name: 'Gare Mouila', city: 'Mouila' },
];

// Générateur de trajets fictifs
const generateMockTrips = (): Trip[] => {
  const trips: Trip[] = [];
  const today = new Date();
  
  // Quelques trajets pour aujourd'hui et les prochains jours
  for (let i = 0; i < 10; i++) {
    const depStation = STATIONS[Math.floor(Math.random() * STATIONS.length)];
    let arrStation = STATIONS[Math.floor(Math.random() * STATIONS.length)];
    while (arrStation.id === depStation.id) {
      arrStation = STATIONS[Math.floor(Math.random() * STATIONS.length)];
    }

    const depTime = new Date(today);
    depTime.setHours(8 + Math.floor(Math.random() * 10), 0, 0, 0); // Entre 8h et 18h
    depTime.setDate(today.getDate() + (i % 3)); // Aujourd'hui, demain, après-demain

    const arrTime = new Date(depTime);
    arrTime.setHours(depTime.getHours() + 4 + Math.floor(Math.random() * 5)); // Trajet de 4 à 9h

    trips.push({
      id: `trip-${i + 1}`,
      departureStation: depStation,
      arrivalStation: arrStation,
      departureTime: depTime.toISOString(),
      arrivalTime: arrTime.toISOString(),
      price: 15000 + Math.floor(Math.random() * 20000), // Entre 15000 et 35000 FCFA
      seatsAvailable: Math.floor(Math.random() * 24),
      totalSeats: 24, // Bus coaster avec 24 places
      busCompany: 'Mwane Ekang Express',
      busNumber: `ME-${100 + i}`,
      status: 'SCHEDULED',
      amenities: ['Climatisation', 'USB'],
    });
  }
  return trips;
};

const MOCK_TRIPS = generateMockTrips();

// Simulation délai réseau
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const tripService = {
  getAll: async (): Promise<Trip[]> => {
    await delay(800);
    return MOCK_TRIPS;
  },

  search: async (filters: TripSearchFilters): Promise<Trip[]> => {
    await delay(800);
    let results = MOCK_TRIPS;

    if (filters.departureCity) {
      results = results.filter(t => 
        t.departureStation.city.toLowerCase().includes(filters.departureCity!.toLowerCase())
      );
    }
    if (filters.arrivalCity) {
      results = results.filter(t => 
        t.arrivalStation.city.toLowerCase().includes(filters.arrivalCity!.toLowerCase())
      );
    }
    if (filters.date) {
      results = results.filter(t => 
        t.departureTime.startsWith(filters.date!)
      );
    }

    return results;
  },

  getById: async (id: string): Promise<Trip | undefined> => {
    await delay(500);
    return MOCK_TRIPS.find(t => t.id === id);
  }
};
