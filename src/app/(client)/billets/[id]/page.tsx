'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Booking } from '@/features/bookings/types';
import { Trip } from '@/features/trips/types';
import { tripService } from '@/features/trips/services/trip.service';
import Ticket from '@/features/tickets/components/Ticket';
import Button from '@/components/ui/Button';
import SecurityBadge from '@/components/ui/SecurityBadge';
import { CheckCircle, Download, Printer, Share2, Home, QrCode, Shield, Calendar, Clock, MapPin } from 'lucide-react';

// Mock service pour récupérer une booking (à déplacer idéalement)
const mockGetBooking = async (id: string): Promise<Booking | null> => {
  // Simuler récupération
  return {
    id: id,
    tripId: 'trip-1', // ID hardcodé pour la démo si non trouvé
    passengers: [
      { firstName: 'Jean', lastName: 'Dupont', seatNumber: '4A', luggageCount: 1 }
    ],
    totalPrice: 15000,
    status: 'CONFIRMED',
    createdAt: new Date().toISOString(),
    qrCode: `BOOKING-${id}-SECURE-HASH`,
  };
};

export default function TicketPage() {
  const params = useParams();
  const router = useRouter();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (params.id) {
        const bookingData = await mockGetBooking(params.id as string);
        if (bookingData) {
          setBooking(bookingData);
          const tripData = await tripService.getById(bookingData.tripId) || await tripService.getAll().then(ts => ts[0]); // Fallback
          setTrip(tripData || null);
        }
      }
      setLoading(false);
    };
    fetchData();
  }, [params.id]);

  const handleDownload = () => {
    window.print();
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Mon billet Mwane Ekang',
          text: `Billet confirmé pour ${trip?.departureStation.city} → ${trip?.arrivalStation.city}`,
          url: window.location.href
        });
      } catch (error) {
        console.log('Partage annulé');
      }
    } else {
      // Fallback: copier le lien
      navigator.clipboard.writeText(window.location.href);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-lg font-medium text-slate-700">Chargement de votre billet...</p>
      </div>
    </div>
  );
  
  if (!booking || !trip) return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center">
      <div className="text-center p-8 bg-white rounded-2xl shadow-xl border border-white/40 max-w-md">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">❌</span>
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-2">Billet introuvable</h2>
        <p className="text-slate-600 mb-6">Le billet que vous recherchez n'existe pas ou a été annulé.</p>
        <Button onClick={() => router.push('/trajets')} className="w-full">
          Retour aux trajets
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header avec confirmation et badges */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-emerald-600" />
            </div>
            <div>
              <h1 className="text-4xl font-black text-slate-900 mb-2">Votre Billet Voyage confirmé !</h1>
              <div className="flex items-center justify-center gap-2">
                <span className="bg-emerald-100 text-emerald-800 font-black px-4 py-2 rounded-xl text-sm border-2 border-emerald-200">
                  ✅ Confirmé
                </span>
                <span className="bg-indigo-100 text-indigo-800 font-black px-4 py-2 rounded-xl text-sm border-2 border-indigo-200">
                  Réf: {booking.id}
                </span>
              </div>
            </div>
          </div>
          
          {/* Badges de confiance */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <SecurityBadge type="secure" size="sm" />
            <SecurityBadge type="verified" size="sm" />
            <SecurityBadge type="guaranteed" size="sm" />
            <SecurityBadge type="certified" size="sm" />
          </div>
        </div>

        {/* Message de succès de téléchargement */}
        {downloadSuccess && (
          <div className="flex items-center gap-3 p-4 bg-emerald-50 border-2 border-emerald-200 rounded-2xl animate-in slide-in-from-top-2 duration-300 max-w-md mx-auto">
            <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />
            <div>
              <p className="text-emerald-800 font-bold text-lg">Billet téléchargé</p>
              <p className="text-emerald-700 text-sm">Votre billet est prêt à être imprimé ou partagé</p>
            </div>
          </div>
        )}

        {/* Récapitulatif rapide */}
        <div className="bg-white/90 backdrop-blur-lg p-6 rounded-3xl shadow-xl border border-white/40">
          <h3 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-indigo-600" />
            Résumé de votre voyage
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
              <Clock className="w-5 h-5 text-indigo-600" />
              <div>
                <p className="text-sm text-slate-600">Heure de départ</p>
                <p className="font-black text-slate-900 text-lg">08:30</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
              <MapPin className="w-5 h-5 text-indigo-600" />
              <div>
                <p className="text-sm text-slate-600">Trajet</p>
                <p className="font-black text-slate-900 text-lg">{trip.departureStation.city} → {trip.arrivalStation.city}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
              <QrCode className="w-5 h-5 text-indigo-600" />
              <div>
                <p className="text-sm text-slate-600">Siège</p>
                <p className="font-black text-slate-900 text-lg">{booking.passengers[0]?.seatNumber}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Billet principal */}
        <div className="flex justify-center">
          <Ticket booking={booking} trip={trip} />
        </div>

        {/* Actions principales */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
          <Button 
            onClick={handleDownload}
            className="h-16 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-black text-lg min-h-[64px] flex items-center justify-center gap-2"
            aria-label="Télécharger ou imprimer votre billet"
          >
            <Download className="w-5 h-5" />
            Télécharger
          </Button>
          
          <Button 
            onClick={() => window.print()}
            variant="outline"
            className="h-16 bg-white border-2 border-indigo-600 text-indigo-600 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-black text-lg min-h-[64px] flex items-center justify-center gap-2"
            aria-label="Imprimer votre billet"
          >
            <Printer className="w-5 h-5" />
            Imprimer
          </Button>
          
          <Button 
            onClick={handleShare}
            variant="outline"
            className="h-16 bg-white border-2 border-slate-600 text-slate-600 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-black text-lg min-h-[64px] flex items-center justify-center gap-2"
            aria-label="Partager votre billet"
          >
            <Share2 className="w-5 h-5" />
            Partager
          </Button>
        </div>

        {/* Actions secondaires */}
        <div className="flex justify-center">
          <Button 
            onClick={() => router.push('/trajets')}
            variant="outline"
            className="h-14 px-8 bg-white/80 backdrop-blur border-2 border-slate-300 text-slate-700 rounded-2xl shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200 font-medium min-h-[56px] flex items-center gap-2"
            aria-label="Réserver un autre voyage"
          >
            <Home className="w-4 h-4" />
            Réserver un autre voyage
          </Button>
        </div>

        {/* Mentions légales et sécurité */}
        <div className="text-center space-y-4">
          <div className="bg-gradient-to-r from-emerald-50 to-blue-50 p-6 rounded-2xl border-2 border-emerald-200 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Shield className="w-6 h-6 text-emerald-600" />
              <h4 className="font-black text-emerald-900 text-lg">Authenticité garantie</h4>
            </div>
            <p className="text-emerald-800 font-medium mb-4">
              Ce billet est authentifié par Mwane Ekang avec QR code sécurisé. 
              Présentez ce code électronique au contrôleur pour validation.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <SecurityBadge type="secure" size="sm" />
              <SecurityBadge type="verified" size="sm" />
              <SecurityBadge type="guaranteed" size="sm" />
            </div>
          </div>
          
          <p className="text-sm text-slate-500">
            En cas de problème, contactez notre support au +241 XX XX XX XX ou par email à support@mwane-ekang.com
          </p>
        </div>
      </div>
    </div>
  );
}
