'use client';

import React from 'react';
import QRCode from 'react-qr-code';
import { Booking } from '@/features/bookings/types';
import { formatPrice, formatDate, formatTime } from '@/utils/formatters';
import { Trip } from '@/features/trips/types';
import { CheckCircle, Shield, QrCode, User, MapPin, Clock, Calendar, Bus } from 'lucide-react';

interface TicketProps {
  booking: Booking;
  trip: Trip;
}

export default function Ticket({ booking, trip }: TicketProps) {
  const passenger = booking.passengers[0]; // Pour l'instant on affiche le premier passager ou on boucle

  return (
    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-sm mx-auto border-2 border-slate-200 relative">
      {/* Badge de statut confirmé */}
      <div className="absolute top-4 right-4 z-20">
        <div className="bg-emerald-500 text-white px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
          <CheckCircle className="w-4 h-4" />
          <span className="font-black text-xs">Confirmé</span>
        </div>
      </div>

      {/* En-tête / Marque */}
      <div className="bg-gradient-to-r from-indigo-900 to-indigo-800 text-white p-6 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-white/5 opacity-30"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Bus className="w-6 h-6" />
            <h2 className="text-2xl font-black tracking-widest uppercase">Mwane Ekang</h2>
          </div>
          <p className="text-sm opacity-90 font-medium">Billet Électronique Officiel</p>
          <div className="flex items-center justify-center gap-2 mt-3">
            <Shield className="w-4 h-4" />
            <span className="text-xs opacity-80">Authentifié et Sécurisé</span>
          </div>
        </div>
      </div>

      {/* Corps du Billet */}
      <div className="p-6 relative">
        {/* Cercles de découpe */}
        <div className="absolute top-0 left-0 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-full border-2 border-slate-200"></div>
        <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-full border-2 border-slate-200"></div>

        {/* Informations critiques mises en avant */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-4 mb-6 border-2 border-indigo-100">
          <div className="text-center mb-4">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-indigo-600" />
              <span className="text-sm text-indigo-600 font-medium">Heure de départ</span>
            </div>
            <div className="text-4xl font-black text-indigo-900 mb-1">
              {formatTime(trip.departureTime)}
            </div>
            <div className="flex items-center justify-center gap-1 text-slate-600">
              <Calendar className="w-4 h-4" />
              <div className="text-sm font-medium">
                {formatDate(trip.departureTime)}
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center px-2">
            <div className="text-left">
              <div className="flex items-center gap-1 mb-1">
                <MapPin className="w-4 h-4 text-indigo-600" />
                <p className="text-xs text-indigo-600 font-medium uppercase">Départ</p>
              </div>
              <p className="font-bold text-slate-900 text-lg">{trip.departureStation.city}</p>
            </div>
            <div className="text-2xl text-indigo-400">➜</div>
            <div className="text-right">
              <div className="flex items-center gap-1 mb-1 justify-end">
                <MapPin className="w-4 h-4 text-indigo-600" />
                <p className="text-xs text-indigo-600 font-medium uppercase">Arrivée</p>
              </div>
              <p className="font-bold text-slate-900 text-lg">{trip.arrivalStation.city}</p>
            </div>
          </div>
        </div>

        {/* Informations passager et siège */}
        <div className="bg-slate-50 rounded-2xl p-4 mb-6 border border-slate-200">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-slate-600" />
              <div>
                <p className="text-xs text-slate-500 font-medium">Passager</p>
                <p className="text-sm font-bold text-slate-900">{passenger.firstName} {passenger.lastName}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 justify-end">
              <div className="text-right">
                <p className="text-xs text-slate-500 font-medium">Siège</p>
                <p className="text-sm font-bold bg-indigo-100 text-indigo-800 px-3 py-1 rounded-lg border-2 border-indigo-200">
                  {passenger.seatNumber}
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-200">
            <Bus className="w-4 h-4 text-slate-600" />
            <p className="text-xs text-slate-500 font-medium">Compagnie</p>
            <p className="text-sm font-semibold text-slate-900">{trip.busCompany}</p>
          </div>
        </div>

        {/* QR Code avec authentification */}
        <div className="text-center mb-4">
          <div className="relative inline-block">
            <div className="absolute -top-2 -right-2 bg-emerald-500 text-white rounded-full p-1 shadow-lg">
              <Shield className="w-4 h-4" />
            </div>
            <div className="p-4 bg-white border-2 border-indigo-200 rounded-2xl shadow-lg">
              <QRCode 
                value={booking.qrCode || JSON.stringify({ id: booking.id, seat: passenger.seatNumber })} 
                size={140}
                style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                viewBox={`0 0 256 256`}
                level="H"
              />
            </div>
          </div>
          <div className="mt-3 space-y-1">
            <p className="text-xs text-slate-600 font-medium flex items-center justify-center gap-1">
              <QrCode className="w-3 h-3" />
              Présentez ce code au contrôleur
            </p>
            <p className="text-xs text-emerald-600 font-medium">QR Code authentifié par Mwane Ekang</p>
          </div>
        </div>
      </div>

      {/* Pied du Billet avec prix et référence */}
      <div className="bg-gradient-to-r from-slate-50 to-indigo-50 p-4 border-t-2 border-dashed border-slate-300">
        <div className="flex justify-between items-center">
          <div className="text-left">
            <p className="text-xs text-slate-500 font-medium">Référence</p>
            <p className="text-sm font-mono font-bold text-slate-900">{booking.id}</p>
            <p className="text-xs text-emerald-600 font-medium mt-1">✅ Valide et Confirmé</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500 font-medium">Prix total</p>
            <p className="text-2xl font-black text-indigo-600">{formatPrice(trip.price)}</p>
            <p className="text-xs text-slate-500 mt-1">Taxes incluses</p>
          </div>
        </div>
      </div>

      {/* Filigrane de sécurité */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="w-full h-full flex items-center justify-center">
          <div className="transform rotate-45 text-8xl font-black text-indigo-900">
            MWANE EKANG
          </div>
        </div>
      </div>
    </div>
  );
}
