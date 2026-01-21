'use client';

import React from 'react';
import Link from 'next/link';
import { Trip } from '../types';
import Button from '@/components/ui/Button';
import { MapPin, Clock, Users, Wifi, Coffee, Luggage } from 'lucide-react';

interface TripCardProps {
  trip: Trip;
}

export default function TripCard({ trip }: TripCardProps) {
  const departureDate = new Date(trip.departureTime);
  const arrivalDate = new Date(trip.arrivalTime);

  const durationMs = arrivalDate.getTime() - departureDate.getTime();
  const durationHours = Math.floor(durationMs / (1000 * 60 * 60));
  const durationMinutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));

  const isAvailable = trip.seatsAvailable > 0;

  return (
    <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-white/40 hover:border-indigo-200 group">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        
        {/* Info Trajet */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-black px-3 py-1.5 rounded-xl shadow-md">
              {trip.busCompany}
            </span>
            <span className="text-slate-500 text-sm font-medium">Bus {trip.busNumber}</span>
            {isAvailable && (
              <div className="flex items-center gap-1 text-emerald-600">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-medium">Disponible</span>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="text-center">
                <p className="text-2xl font-black text-slate-900">
                  {departureDate.toLocaleTimeString('fr-GA', { hour: '2-digit', minute: '2-digit' })}
                </p>
                <div className="flex items-center gap-1 text-slate-600 mt-1">
                  <MapPin className="w-3 h-3" />
                  <p className="text-sm font-medium">{trip.departureStation.city}</p>
                </div>
                <p className="text-xs text-slate-500">{trip.departureStation.name}</p>
              </div>

              <div className="hidden sm:flex flex-col items-center px-4">
                <span className="text-xs text-slate-500 font-medium mb-1">
                  {durationHours}h{durationMinutes > 0 ? durationMinutes : ''}
                </span>
                <div className="w-20 h-0.5 bg-gradient-to-r from-indigo-300 to-purple-300 relative">
                  <div className="absolute top-1/2 left-0 w-1.5 h-1.5 bg-indigo-500 rounded-full transform -translate-y-1/2"></div>
                  <div className="absolute top-1/2 right-0 w-1.5 h-1.5 bg-purple-500 rounded-full transform -translate-y-1/2"></div>
                </div>
              </div>

              <div className="text-center">
                <p className="text-2xl font-black text-slate-900">
                  {arrivalDate.toLocaleTimeString('fr-GA', { hour: '2-digit', minute: '2-digit' })}
                </p>
                <div className="flex items-center gap-1 text-slate-600 mt-1">
                  <MapPin className="w-3 h-3" />
                  <p className="text-sm font-medium">{trip.arrivalStation.city}</p>
                </div>
                <p className="text-xs text-slate-500">{trip.arrivalStation.name}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Info Prix & Action */}
        <div className="flex flex-col items-end gap-3 w-full md:w-auto">
          <div className="text-right">
            <p className="text-3xl font-black text-indigo-600">
              {new Intl.NumberFormat('fr-GA', { style: 'currency', currency: 'XAF' }).format(trip.price)}
            </p>
            <div className="flex items-center gap-2 text-sm text-slate-600 mt-1">
              <Users className="w-4 h-4" />
              <span className={`font-medium ${isAvailable ? 'text-emerald-600' : 'text-red-600'}`}>
                {isAvailable ? `${trip.seatsAvailable} places` : 'Complet'}
              </span>
            </div>
          </div>
          
          <Link href={`/reservations/${trip.id}`} className="w-full md:w-auto">
            <Button 
              disabled={!isAvailable}
              size="lg"
              className="min-h-[56px] px-8 font-black text-base shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              aria-label={isAvailable ? `Réserver le trajet de ${trip.departureStation.city} à ${trip.arrivalStation.city}` : 'Trajet complet - impossible de réserver'}
            >
              {isAvailable ? 'Réserver maintenant' : 'Complet'}
            </Button>
          </Link>
        </div>
      </div>

      {/* Services */}
      {trip.amenities && (
        <div className="mt-6 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2 text-slate-600 text-sm">
            <span className="font-medium">Services :</span>
            {trip.amenities.includes('WiFi') && (
              <div className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-lg">
                <Wifi className="w-4 h-4" />
                <span>WiFi</span>
              </div>
            )}
            {trip.amenities.includes('Climatisation') && (
              <div className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-lg">
                <Coffee className="w-4 h-4" />
                <span>Climatisation</span>
              </div>
            )}
            {trip.amenities.includes('Bagages') && (
              <div className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-lg">
                <Luggage className="w-4 h-4" />
                <span>Bagages</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
