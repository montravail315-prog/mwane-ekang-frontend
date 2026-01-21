'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { Trip } from '@/features/trips/types';
import { tripService } from '@/features/trips/services/trip.service';
import Button from '@/components/ui/Button';
import { formatPrice, formatDate, formatTime } from '@/utils/formatters';
import Badge from '@/components/ui/Badge';
import Input from '@/components/ui/Input';

import { useSearchParams } from 'next/navigation';

function BilletterieVenteContent() {
  const searchParams = useSearchParams();
  const preSelectedTripId = searchParams.get('tripId');
  
  const [todaysTrips, setTodaysTrips] = useState<Trip[]>([]);
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPrinting, setIsPrinting] = useState(false);

  // Formulaire vente
  const [passengerName, setPassengerName] = useState('');
  const [hasExtraLuggage, setHasExtraLuggage] = useState(false);

  useEffect(() => {
    const fetchTrips = async () => {
      const trips = await tripService.getAll();
      setTodaysTrips(trips);
      
      if (preSelectedTripId) {
        const found = trips.find(t => t.id === preSelectedTripId);
        if (found) setSelectedTrip(found);
      }
      setLoading(false);
    };
    fetchTrips();
  }, [preSelectedTripId]);

  const handleQuickSale = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTrip || !passengerName) return;
    
    setIsPrinting(true);
    // Simulation délai impression
    await new Promise(r => setTimeout(r, 1500));
    
    alert(`Billet imprimé pour ${passengerName} !`);
    setIsPrinting(false);
    setPassengerName('');
    setHasExtraLuggage(false);
    setSelectedTrip(null);
  };

  const luggageFee = hasExtraLuggage ? 5000 : 0;
  const totalAmount = selectedTrip ? selectedTrip.price + luggageFee : 0;

  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-gray-900 font-display tracking-tight">Vente au Comptoir</h1>
        <p className="text-gray-500 mt-2 text-lg">Enregistrement rapide des passagers en agence.</p>
        <div className="mt-4 flex justify-center">
          <div className="bg-indigo-50 text-indigo-700 px-6 py-2 rounded-2xl text-sm font-black border border-indigo-100 flex items-center gap-2">
            <span className="text-lg">📅</span> {formatDate(new Date())}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Colonne Gauche : Départs du jour (Centrée visuellement) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between mb-4 px-2">
             <h2 className="text-2xl font-bold text-gray-800">Départs disponibles</h2>
             <span className="text-xs text-gray-400 font-black uppercase tracking-widest">{todaysTrips.length} bus</span>
          </div>
          
          {loading ? (
            <div className="space-y-4">
               {[1,2,3].map(i => <div key={i} className="h-28 bg-gray-100 rounded-3xl animate-pulse"></div>)}
            </div>
          ) : (
            <div className="space-y-4">
              {todaysTrips.map(trip => (
                <button 
                  key={trip.id}
                  onClick={() => setSelectedTrip(trip)}
                  className={`
                    w-full text-left p-8 rounded-3xl border-2 transition-all group relative overflow-hidden
                    ${selectedTrip?.id === trip.id 
                      ? 'border-indigo-600 bg-white shadow-2xl shadow-indigo-100 scale-[1.02]' 
                      : 'border-transparent bg-white shadow-sm hover:border-gray-200 hover:shadow-lg'
                    }
                  `}
                >
                  {selectedTrip?.id === trip.id && (
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                  )}

                  <div className="flex flex-col transition-all">
                    {/* Top Row: Time and Destination */}
                    <div className="flex items-center justify-between relative z-10 mb-6">
                      <div className="flex items-center gap-6">
                        <div className="text-center min-w-[70px]">
                            <p className="text-2xl font-black text-gray-900">{formatTime(trip.departureTime)}</p>
                            <p className="text-[10px] font-black text-indigo-500 uppercase tracking-tighter">Départ</p>
                        </div>
                        
                        <div className="w-px h-10 bg-gray-100"></div>
                        
                        <div>
                            <p className="text-lg font-black text-gray-900 group-hover:text-indigo-600 transition-colors">
                              {trip.arrivalStation.city}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded">Bus #{trip.busNumber}</span>
                                <span className="text-xs text-gray-400">•</span>
                                <span className="text-[10px] font-medium text-gray-500">{trip.busCompany}</span>
                            </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Row: Price and Seats (More visible) */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-50 bg-gray-50/50 -mx-8 -mb-8 px-8 py-4 relative z-10">
                       <div className="flex flex-col">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Prix du billet</p>
                          <p className="text-3xl font-black text-indigo-600 font-display leading-none">
                            {formatPrice(trip.price)}
                          </p>
                       </div>
                       <div className="text-right">
                          <Badge variant={trip.seatsAvailable < 5 ? 'error' : 'success'}>
                            {trip.seatsAvailable} places disponibles
                          </Badge>
                       </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Colonne Droite : Formulaire Vente (Plus compacte et centrée verticalement) */}
        <div className="lg:col-span-4 relative">
          <div className="bg-white p-8 rounded-4xl shadow-2xl border border-gray-100 sticky top-8 overflow-hidden group/card transition-all hover:shadow-indigo-100/50">
            {/* Background design element */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-600/5 rounded-full blur-3xl group-hover/card:bg-indigo-600/10 transition-colors"></div>

            <h2 className="text-xl font-black mb-8 text-gray-900 flex items-center gap-4 relative z-10">
              <span className="w-10 h-10 bg-indigo-600 text-white rounded-2xl flex items-center justify-center text-lg shadow-lg shadow-indigo-200">🎫</span>
              Billet Rapide
            </h2>

            {!selectedTrip ? (
              <div className="text-center py-20 px-8 relative z-10">
                <div className="text-5xl mb-6 grayscale opacity-20">🚍</div>
                <h4 className="text-base font-bold text-gray-900 mb-2">Prêt pour la vente ?</h4>
                <p className="text-gray-400 text-xs text-balance">Veuillez sélectionner l&apos;un des départs disponibles sur la gauche.</p>
              </div>
            ) : (
              <form onSubmit={handleQuickSale} className="space-y-6 relative z-10">
                <div className="bg-indigo-50/50 p-5 rounded-2xl border border-indigo-100/50 backdrop-blur-sm">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Trajet choisi</span>
                    <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">#{selectedTrip.id.slice(-4)}</span>
                  </div>
                  <p className="text-xl font-black text-indigo-900 leading-tight">
                    {selectedTrip.departureStation.city} 
                    <span className="mx-2 text-indigo-300">→</span> 
                    {selectedTrip.arrivalStation.city}
                  </p>
                  <p className="text-xs text-indigo-600 font-bold mt-2 flex items-center gap-2">
                    <span>🕒 {formatTime(selectedTrip.departureTime)}</span>
                    <span>•</span>
                    <span>📍 Quai {(selectedTrip.id.charCodeAt(0) % 5) + 1}</span>
                  </p>
                </div>

                <div className="space-y-2">
                  <Input 
                    label="Nom complet du passager"
                    placeholder="Saisir Nom & Prénom..."
                    value={passengerName}
                    onChange={(e) => setPassengerName(e.target.value)}
                    className="bg-gray-50 border-none h-12 text-base font-medium rounded-xl focus:ring-4 focus:ring-indigo-100 transition-all px-4"
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-[10px] font-black text-gray-700 uppercase tracking-widest ml-1">Suppléments</label>
                  <button 
                    type="button"
                    onClick={() => setHasExtraLuggage(!hasExtraLuggage)}
                    className={`
                      w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all
                      ${hasExtraLuggage ? 'border-amber-400 bg-amber-50 shadow-inner' : 'border-gray-50 bg-gray-50 hover:border-gray-200'}
                    `}
                  >
                     <div className="flex items-center gap-3">
                        <span className="text-xl">🧳</span>
                        <div className="text-left">
                          <p className="text-xs font-bold text-gray-900">Bagage supplémentaire</p>
                          <p className="text-[9px] text-gray-500 font-bold uppercase">Max 25kg</p>
                        </div>
                     </div>
                     <span className={`text-xs font-black transition-colors ${hasExtraLuggage ? 'text-amber-700' : 'text-gray-400'}`}>+ 5 000 F</span>
                  </button>
                </div>

                <div className="pt-6 border-t border-gray-100 mt-8 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">Total à régler</span>
                    <span className="text-3xl font-black text-indigo-950 font-display">
                      {formatPrice(totalAmount)}
                    </span>
                  </div>
                  
                  <Button 
                    type="submit" 
                    size="lg" 
                    isLoading={isPrinting}
                    className="w-full py-4 text-lg font-black rounded-2xl shadow-xl shadow-indigo-100 transition-all hover:scale-[1.01] active:scale-[0.99]"
                  >
                    Encaissement & Ticket
                  </Button>
                  
                  <button 
                    type="button" 
                    onClick={() => {
                      setSelectedTrip(null);
                      setPassengerName('');
                      setHasExtraLuggage(false);
                    }}
                    className="w-full text-center text-[10px] font-black text-gray-300 hover:text-red-400 uppercase tracking-widest transition-colors pt-2"
                  >
                    Annuler la transaction
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BilletterieVentePage() {
  return (
    <Suspense fallback={
      <div className="p-8 max-w-7xl mx-auto min-h-screen">
        <div className="animate-pulse space-y-4">
          <div className="h-12 bg-gray-200 rounded-2xl w-1/3"></div>
          <div className="h-64 bg-gray-200 rounded-2xl"></div>
        </div>
      </div>
    }>
      <BilletterieVenteContent />
    </Suspense>
  );
}
