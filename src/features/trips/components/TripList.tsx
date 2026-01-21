'use client';

import React, { useEffect, useState } from 'react';
import { Trip, TripSearchFilters } from '../types';
import { tripService } from '../services/trip.service';
import TripCard from './TripCard';
import TripFilters from './TripFilters';
import { Bus, Search, RefreshCw } from 'lucide-react';

export default function TripList() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTrips = async (filters: TripSearchFilters = {}) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await tripService.search(filters);
      setTrips(data);
    } catch (error) {
      console.error('Failed to fetch trips', error);
      setError('Impossible de charger les trajets. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  return (
    <div className="space-y-6">
      <TripFilters onFilter={fetchTrips} isLoading={isLoading} />

      <div className="space-y-4">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16 bg-white/60 backdrop-blur-lg rounded-2xl border border-white/40">
            <div className="relative mb-4">
              <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
              <Bus className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-indigo-600" />
            </div>
            <p className="text-slate-600 font-medium animate-pulse">Recherche des trajets en cours...</p>
          </div>
        ) : error ? (
          <div className="text-center py-16 bg-red-50 rounded-2xl border border-red-200">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-red-600" />
            </div>
            <p className="text-red-800 font-medium mb-4">{error}</p>
            <button 
              onClick={() => fetchTrips({})}
              className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors font-medium shadow-lg hover:shadow-xl transform hover:scale-105 min-h-[48px]"
              aria-label="Réessayer de charger les trajets"
            >
              <RefreshCw className="w-4 h-4" />
              Réessayer
            </button>
          </div>
        ) : trips.length > 0 ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <p className="text-slate-700 font-medium">
                {trips.length} trajet{trips.length > 1 ? 's' : ''} disponible{trips.length > 1 ? 's' : ''}
              </p>
              <div className="flex items-center gap-2 text-sm text-green-600">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Disponibles</span>
              </div>
            </div>
            {trips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bus className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-700 font-medium mb-2">Aucun trajet trouvé pour cette recherche</p>
            <p className="text-slate-500 text-sm mb-6">Essayez de modifier vos critères de recherche</p>
            <button 
              onClick={() => fetchTrips({})}
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-medium shadow-lg hover:shadow-xl transform hover:scale-105 min-h-[48px]"
              aria-label="Voir tous les trajets disponibles"
            >
              <Search className="w-4 h-4" />
              Voir tous les trajets
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
