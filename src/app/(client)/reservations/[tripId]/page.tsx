'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Trip } from '@/features/trips/types';
import { tripService } from '@/features/trips/services/trip.service';
import { bookingService } from '@/features/bookings/services/booking.service';
import SeatMap from '@/features/bookings/components/SeatMap';
import BookingForm from '@/features/bookings/components/BookingForm';
import { Passenger } from '@/features/bookings/types';
import Button from '@/components/ui/Button';
import ProgressBar from '@/components/ui/ProgressBar';
import SuccessAnimation from '@/components/ui/SuccessAnimation';
import SecurityBadge from '@/components/ui/SecurityBadge';
import { useUI } from '@/context/UIContext';

export default function ReservationPage() {
  const params = useParams();
  const router = useRouter();
  const { success, error: showError } = useUI();
  
  const [trip, setTrip] = useState<Trip | null>(null);
  const [occupiedSeats, setOccupiedSeats] = useState<string[]>([]);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [step, setStep] = useState<'SEATS' | 'INFO' | 'PAYMENT'>('SEATS');
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<Passenger[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  // Charger le trajet et les sièges
  useEffect(() => {
    const init = async () => {
      if (params.tripId) {
        const tripData = await tripService.getById(params.tripId as string);
        const seatsData = await bookingService.getOccupiedSeats(params.tripId as string);
        setTrip(tripData || null);
        setOccupiedSeats(seatsData || []);
        setLoading(false);
      }
    };
    init();
  }, [params.tripId]);

  const handleToggleSeat = (seat: string) => {
    setSelectedSeats(prev => 
      prev.includes(seat) ? prev.filter(s => s !== seat) : [...prev, seat]
    );
  };

  const handleSeatsSubmit = (seats: string[]) => {
    setSelectedSeats(seats);
    setStep('INFO');
    success('Sièges sélectionnés avec succès !');
  };

  const handlePassengersSubmit = (passengers: Passenger[]) => {
    setFormData(passengers);
    setStep('PAYMENT');
    success('Informations passagers enregistrées !');
  };

  const handlePaymentSubmit = async () => {
    if (!trip) return;
    setLoading(true);
    try {
      const totalPrice = trip.price * formData.length;
      const booking = await bookingService.create(trip.id, formData, totalPrice);
      
      // Afficher l'animation de succès
      setShowSuccess(true);
      
      // Redirection rapide sans timeout excessif
      setTimeout(() => {
        router.push(`/billets/${booking.id}`); 
      }, 1500); // Réduit de 2500ms à 1500ms
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erreur lors de la réservation';
      console.error('Erreur réservation:', error);
      showError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Définir les étapes de progression
  const progressSteps = [
    { 
      id: 'seats', 
      label: 'Choix des sièges', 
      status: step === 'SEATS' ? 'active' as const : (step === 'INFO' || step === 'PAYMENT') ? 'completed' as const : 'upcoming' as const
    },
    { 
      id: 'info', 
      label: 'Informations', 
      status: step === 'INFO' ? 'active' as const : step === 'PAYMENT' ? 'completed' as const : 'upcoming' as const
    },
    { 
      id: 'payment', 
      label: 'Paiement', 
      status: step === 'PAYMENT' ? 'active' as const : 'upcoming' as const
    }
  ];

  if (loading && !trip) return <div className="p-8 text-center">Chargement de la réservation...</div>;
  if (!trip) return <div className="p-8 text-center">Trajet introuvable</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 min-h-screen">
       {/* Barre de progression moderne */}
       <div className="mb-8 sticky top-0 bg-white/90 backdrop-blur-lg py-4 z-10 border-b border-slate-100">
         <ProgressBar steps={progressSteps} className="max-w-2xl mx-auto" />
       </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Colonne Gauche : Processus */}
        <div className="flex-1">
          {step === 'SEATS' && (
            <div>
              <div className="text-center mb-6">
                <h1 className="text-3xl font-black text-slate-900 mb-2">Sélectionnez vos sièges</h1>
                <p className="text-lg text-slate-600 font-medium">Étape 1 sur 3 - Choisissez vos places pour votre voyage</p>
              </div>
              
              <SeatMap
                totalSeats={trip.totalSeats}
                occupiedSeats={occupiedSeats}
                selectedSeats={selectedSeats}
                onToggleSeat={handleToggleSeat}
              />
              
              <div className="mt-6 flex justify-between items-center">
                <div className="text-slate-600">
                  <p className="font-medium text-sm">{selectedSeats.length} siège{selectedSeats.length > 1 ? 'x' : ''} sélectionné{selectedSeats.length > 1 ? 's' : ''}</p>
                  {selectedSeats.length > 0 && (
                    <p className="text-xs text-slate-500">Places : {selectedSeats.join(', ')}</p>
                  )}
                </div>
                <Button
                  onClick={() => handleSeatsSubmit(selectedSeats)}
                  disabled={selectedSeats.length === 0}
                  className="h-12 px-6 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-black text-base disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  Continuer ({selectedSeats.length} place{selectedSeats.length > 1 ? 's' : ''})
                </Button>
              </div>
            </div>
          )}

          {step === 'INFO' && (
            <div>
              <button 
                onClick={() => setStep('SEATS')}
                className="mb-4 text-slate-500 hover:text-slate-700 flex items-center gap-2 font-medium transition-colors text-sm"
              >
                ← Retour au choix des sièges
              </button>
              <div className="text-center mb-6">
                <h2 className="text-2xl font-black text-slate-900 mb-2">Informations des passagers</h2>
                <p className="text-base text-slate-600 font-medium">Étape 2 sur 3 - Remplissez les informations pour {selectedSeats.length} passager{selectedSeats.length > 1 ? 's' : ''}</p>
              </div>
              <BookingForm 
                selectedSeats={selectedSeats}
                onSubmit={handlePassengersSubmit}
                isLoading={loading}
              />
            </div>
          )}

          {step === 'PAYMENT' && (
            <div className="bg-white/90 backdrop-blur-lg p-6 rounded-3xl shadow-xl border border-white/40">
               <button 
                onClick={() => setStep('INFO')}
                className="mb-4 text-slate-500 hover:text-slate-700 flex items-center gap-2 font-medium transition-colors text-sm"
              >
                ← Retour aux informations
              </button>
              <div className="text-center mb-6">
                <h2 className="text-2xl font-black text-slate-900 mb-2">Paiement Sécurisé</h2>
                <p className="text-base text-slate-600 font-medium">Étape 3 sur 3 - Finalisez votre réservation en toute sécurité</p>
              </div>
              
              {/* Badges de confiance en haut */}
              <div className="flex flex-wrap justify-center gap-3 mb-6">
                <SecurityBadge type="secure" size="sm" />
                <SecurityBadge type="verified" size="sm" />
                <SecurityBadge type="guaranteed" size="sm" />
                <SecurityBadge type="certified" size="sm" />
              </div>
              
              <div className="space-y-4">
                 <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-4 rounded-2xl border-2 border-indigo-100">
                    <p className="text-indigo-900 font-black text-base mb-4 text-center">Choisissez votre mode de paiement</p>
                    
                    <div className="grid grid-cols-1 gap-4">
                       <button className="p-4 bg-white rounded-2xl border-2 border-gray-200 hover:border-orange-400 transition-all hover:shadow-xl group transform hover:scale-105">
                         <div className="flex items-center gap-3">
                           <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.64-7.24-2.56-9.28-5.14L2 17l1.72 1.72c2.04 2.58 5.34 4.5 9.28 5.14L21 17l-1.72-1.72z"/>
                              </svg>
                           </div>
                           <div className="text-left">
                              <p className="font-black text-gray-900 text-base">Mobile Money</p>
                              <p className="text-xs text-gray-600 font-medium">Airtel Money, Moov Money, MTN Mobile Money</p>
                           </div>
                         </div>
                       </button>
                       <button className="p-4 bg-white rounded-2xl border-2 border-gray-200 hover:border-blue-400 transition-all hover:shadow-xl group transform hover:scale-105">
                         <div className="flex items-center gap-3">
                           <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3zM3 10l6.5 6.5L16 10"/>
                              </svg>
                           </div>
                           <div className="text-left">
                              <p className="font-black text-gray-900 text-base">Carte Bancaire</p>
                              <p className="text-xs text-gray-600 font-medium">Visa, Mastercard, UnionPay</p>
                           </div>
                         </div>
                       </button>
                    </div>
                 </div>
                 
                 {/* Message de sécurité renforcé */}
                 <div className="bg-emerald-50 border-2 border-emerald-200 p-4 rounded-2xl">
                    <div className="flex items-center gap-3 mb-2">
                      <svg className="w-5 h-5 text-emerald-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
                      </svg>
                      <p className="font-black text-emerald-900 text-base">Garantie de sécurité</p>
                    </div>
                    <p className="text-emerald-800 font-medium text-sm">Vos données bancaires sont protégées par chiffrement SSL à 256 bits. Nous ne stockons jamais vos informations de paiement.</p>
                 </div>
                 
                 <div className="flex justify-center">
                   <Button 
                     onClick={handlePaymentSubmit}
                     isLoading={loading}
                     className="h-14 px-8 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-black text-lg"
                   >
                     {loading ? (
                       <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                     ) : (
                       `Payer ${trip?.price * formData.length || 0} XAF`
                     )}
                   </Button>
                 </div>
              </div>
            </div>
          )}
        </div>

        {/* Colonne Droite : Récapitulatif */}
        <div className="w-full lg:w-72 h-fit bg-white p-6 rounded-2xl shadow-xl border border-gray-100 sticky top-4">
          <h3 className="text-lg font-bold mb-4 border-b pb-3">Récapitulatif</h3>
          
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center text-gray-600">
              <span className="text-xs">Départ</span>
              <span className="font-bold text-gray-900 text-right text-sm">{trip?.departureStation?.city || 'N/A'}</span>
            </div>
            <div className="flex justify-between items-center text-gray-600">
              <span className="text-xs">Arrivée</span>
              <span className="font-bold text-gray-900 text-right text-sm">{trip?.arrivalStation?.city || 'N/A'}</span>
            </div>
            <div className="flex justify-between items-center text-gray-600 pt-2 border-t border-gray-50">
               <span className="text-xs">Passagers</span>
               <span className="font-bold text-gray-900 text-sm">x {selectedSeats.length}</span>
            </div>
            {selectedSeats.length > 0 && (
              <div className="flex justify-between text-xs text-gray-500">
                <span>Sièges</span>
                <span className="font-mono text-xs">{selectedSeats.join(', ')}</span>
              </div>
            )}
            
            <div className="pt-4 mt-3 border-t border-gray-100">
               <div className="flex justify-between items-center text-gray-500 mb-1">
                  <span className="text-xs">Prix unitaire</span>
                  <span className="text-xs">{new Intl.NumberFormat('fr-GA', { style: 'currency', currency: 'XAF' }).format(trip?.price || 0)}</span>
               </div>
               <div className="flex justify-between items-center font-bold text-lg text-indigo-900">
                <span className="text-sm">Total</span>
                <span className="text-sm">
                  {new Intl.NumberFormat('fr-GA', { style: 'currency', currency: 'XAF' }).format((trip?.price || 0) * selectedSeats.length)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Animation de succès */}
      <SuccessAnimation 
        message="Réservation confirmée !"
        submessage="Vous allez être redirigé vers votre billet..."
        isVisible={showSuccess}
      />
    </div>
  );
}
