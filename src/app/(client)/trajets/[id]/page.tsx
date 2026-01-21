'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Trip } from '@/features/trips/types';
import { tripService } from '@/features/trips/services/trip.service';
import Button from '@/components/ui/Button';

export default function TripDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTrip = async () => {
      if (params.id) {
        const data = await tripService.getById(params.id as string);
        setTrip(data || null);
      }
      setIsLoading(false);
    };
    fetchTrip();
  }, [params.id]);

  if (isLoading) return <div className="text-center py-20">Chargement...</div>;
  if (!trip) return <div className="text-center py-20">Trajet introuvable.</div>;

  const departureDate = new Date(trip.departureTime);
  const arrivalDate = new Date(trip.arrivalTime);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <button 
        onClick={() => router.back()} 
        className="mb-6 text-indigo-600 hover:text-indigo-800 flex items-center gap-2"
      >
        ← Retour aux trajets
      </button>

      <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-100">
        <div className="bg-indigo-600 p-6 text-white">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                {trip.departureStation.city} <span className="opacity-70">→</span> {trip.arrivalStation.city}
              </h1>
              <p className="opacity-90 mt-1">{trip.busCompany} - Bus {trip.busNumber}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">
                {new Intl.NumberFormat('fr-GA', { style: 'currency', currency: 'XAF' }).format(trip.price)}
              </div>
              <div className="text-sm opacity-90">par passager</div>
            </div>
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* Horaires */}
          <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
            <div className="text-center">
              <p className="text-gray-500 text-sm">Départ</p>
              <p className="text-xl font-bold text-gray-900">
                {departureDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
              <p className="text-sm text-gray-600">
                {departureDate.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' })}
              </p>
              <p className="text-xs text-gray-400 mt-1">{trip.departureStation.name}</p>
            </div>

            <div className="flex-1 px-8 flex flex-col items-center">
               <span className="text-gray-400 text-sm mb-1">Durée estimée</span>
               <div className="w-full h-0.5 bg-gray-300 relative">
                  <div className="absolute -top-1.5 left-0 w-3 h-3 bg-gray-400 rounded-full"></div>
                  <div className="absolute -top-1.5 right-0 w-3 h-3 bg-gray-400 rounded-full"></div>
               </div>
            </div>

            <div className="text-center">
              <p className="text-gray-500 text-sm">Arrivée</p>
              <p className="text-xl font-bold text-gray-900">
                {arrivalDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
              <p className="text-sm text-gray-600">
                {arrivalDate.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' })}
              </p>
               <p className="text-xs text-gray-400 mt-1">{trip.arrivalStation.name}</p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Services à bord</h3>
            <div className="flex flex-wrap gap-3">
              {trip.amenities?.map(amenity => (
                <span key={amenity} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  ✓ {amenity}
                </span>
              ))}
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                2 Bagages inclus
              </span>
            </div>
          </div>

          {/* Action */}
          <div className="pt-6 border-t border-gray-100 flex justify-between items-center">
             <div>
                <p className="text-sm text-gray-500">Places restantes</p>
                <p className="text-lg font-bold text-gray-900">{trip.seatsAvailable} / {trip.totalSeats}</p>
             </div>
             <Link href={`/reservations/${trip.id}`}>
               <Button size="lg" className="w-auto px-8 py-3 text-lg" disabled={trip.seatsAvailable === 0}>
                  Réserver ce trajet
               </Button>
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
