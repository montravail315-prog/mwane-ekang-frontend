'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Booking } from '@/features/bookings/types';
import { tripService } from '@/features/trips/services/trip.service';
import { Trip } from '@/features/trips/types';

// Mock pour simuler la liste des réservations
const mockBookings: Booking[] = [
  {
    id: 'res-123',
    tripId: 'trip-1',
    passengers: [{ firstName: 'Jean', lastName: 'Dupont', seatNumber: '12A', luggageCount: 1 }],
    totalPrice: 15000,
    status: 'CONFIRMED',
    createdAt: new Date().toISOString(),
    qrCode: 'QR-VAL-123'
  },
  {
    id: 'res-456',
    tripId: 'trip-2',
    passengers: [{ firstName: 'Jean', lastName: 'Dupont', seatNumber: '05C', luggageCount: 0 }],
    totalPrice: 12500,
    status: 'COMPLETED',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    qrCode: 'QR-VAL-456'
  }
];

export default function BilletsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [tripsData, setTripsData] = useState<Record<string, Trip>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      // Simuler chargement
      setBookings(mockBookings);
      
      const allTrips = await tripService.getAll();
      const tripMap: Record<string, Trip> = {};
      allTrips.forEach(t => {
        tripMap[t.id] = t;
      });
      setTripsData(tripMap);
      setIsLoading(false);
    };
    fetchData();
  }, []);

  if (isLoading) return <div className="p-8 text-center">Chargement de vos billets...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 font-display">Mes Billets</h1>

      {bookings.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-dashed border-gray-200">
          <p className="text-gray-500 mb-4">Vous n&apos;avez pas encore de billets.</p>
          <Link href="/trajets" className="text-indigo-600 font-bold hover:underline">
            Réserver mon premier trajet →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => {
            const trip = tripsData[booking.tripId] || tripsData[Object.keys(tripsData)[0]]; // Fallback
            if (!trip) return null;

            return (
              <Link 
                key={booking.id} 
                href={`/billets/${booking.id}`}
                className="block bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <span>Réf: {booking.id}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        booking.status === 'CONFIRMED' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {booking.status === 'CONFIRMED' ? 'À venir' : 'Passé'}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {trip.departureStation.city} → {trip.arrivalStation.city}
                    </h3>
                    <p className="text-gray-600 mt-1">
                      {new Date(trip.departureTime).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                      {' à '}
                      {new Date(trip.departureTime).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-indigo-600">
                      {new Intl.NumberFormat('fr-GA', { style: 'currency', currency: 'XAF' }).format(booking.totalPrice)}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">
                      {booking.passengers.length} passager(s)
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center text-indigo-600 font-medium text-sm">
                  <span>Voir le QR Code</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
