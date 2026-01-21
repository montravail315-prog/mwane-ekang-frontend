'use client';

import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Users, Fuel, AlertTriangle, CheckCircle, Phone, Navigation } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

interface Trip {
  id: number;
  time: string;
  departure: string;
  arrival: string;
  vehicle: string;
  capacity: number;
  booked: number;
  status: 'ready' | 'confirmed' | 'available' | 'in-progress' | 'completed';
  gate: string;
  estimatedDuration: string;
  fuelLevel: string;
  driverNotes: string;
  coordinatorPhone: string;
}

interface ScheduleData {
  today: {
    date: string;
    fullDate: string;
    trips: Trip[];
  };
  tomorrow: {
    date: string;
    fullDate: string;
    trips: Trip[];
  };
  week: {
    date: string;
    fullDate: string;
    trips: Trip[];
  };
}

export default function ChauffeurPlanningPage() {
  const [selectedDay, setSelectedDay] = useState<keyof ScheduleData>('today');
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);

  // Données réalistes de planning
  const scheduleData: ScheduleData = {
    today: {
      date: 'Aujourd\'hui',
      fullDate: '19 Janvier 2026',
      trips: [
        {
          id: 1,
          time: '06:30',
          departure: 'Douala',
          arrival: 'Yaoundé',
          vehicle: 'Bus #42',
          capacity: 55,
          booked: 48,
          status: 'ready' as const,
          gate: 'A12',
          estimatedDuration: '3h 45min',
          fuelLevel: '85%',
          driverNotes: 'Contrôle technique OK',
          coordinatorPhone: '+237 6 12 34 56 78'
        },
        {
          id: 2,
          time: '14:00',
          departure: 'Yaoundé',
          arrival: 'Douala',
          vehicle: 'Bus #15',
          capacity: 45,
          booked: 32,
          status: 'confirmed' as const,
          gate: 'B08',
          estimatedDuration: '3h 30min',
          fuelLevel: '60%',
          driverNotes: 'Plein de carburant requis',
          coordinatorPhone: '+237 6 23 45 67 89'
        }
      ]
    },
    tomorrow: {
      date: 'Demain',
      fullDate: '20 Janvier 2026',
      trips: [
        {
          id: 3,
          time: '07:00',
          departure: 'Douala',
          arrival: 'Bafoussam',
          vehicle: 'Bus #42',
          capacity: 55,
          booked: 0,
          status: 'available' as const,
          gate: 'A12',
          estimatedDuration: '2h 30min',
          fuelLevel: '40%',
          driverNotes: 'Vidange requise avant départ',
          coordinatorPhone: '+237 6 12 34 56 78'
        }
      ]
    },
    week: {
      date: 'Cette semaine',
      fullDate: '19 - 25 Janvier 2026',
      trips: [
        {
          id: 4,
          time: '08:30',
          departure: 'Douala',
          arrival: 'Garoua',
          vehicle: 'Bus #28',
          capacity: 50,
          booked: 35,
          status: 'confirmed' as const,
          gate: 'C05',
          estimatedDuration: '6h 00min',
          fuelLevel: '70%',
          driverNotes: 'Long trajet - pause prévue',
          coordinatorPhone: '+237 6 34 56 78 90'
        }
      ]
    }
  };

  const currentSchedule = scheduleData[selectedDay];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'confirmed': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'available': return 'bg-slate-100 text-slate-600 border-slate-200';
      case 'in-progress': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'completed': return 'bg-gray-100 text-gray-600 border-gray-200';
      default: return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'ready': return 'PRÊT À PARTIR';
      case 'confirmed': return 'CONFIRMÉ';
      case 'available': return 'DISPONIBLE';
      case 'in-progress': return 'EN COURS';
      case 'completed': return 'TERMINÉ';
      default: return status;
    }
  };

  const handleStartTrip = (trip: Trip) => {
    setSelectedTrip(trip);
    // Logique pour démarrer le trajet
    console.log('Démarrage du trajet:', trip);
    // Rediriger vers la page en-route avec les données du trajet
  };

  const handleCallCoordinator = (phone: string) => {
    window.open(`tel:${phone}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900 mb-2">Planning de Conduite</h1>
        <p className="text-slate-600">Gestion de vos trajets et véhicules assignés</p>
      </div>

      {/* Sélecteur de période */}
      <div className="flex gap-2 p-1 bg-slate-100 rounded-lg">
        {(Object.keys(scheduleData) as Array<keyof ScheduleData>).map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`flex-1 py-2 px-4 rounded-md font-medium text-sm transition-colors ${
              selectedDay === day
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {scheduleData[day].date}
          </button>
        ))}
      </div>

      {/* Info période */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-blue-600" />
          <div>
            <p className="font-bold text-blue-900">{currentSchedule.fullDate}</p>
            <p className="text-sm text-blue-700">{currentSchedule.trips.length} trajet(s) programmé(s)</p>
          </div>
        </div>
      </Card>

      {/* Liste des trajets */}
      <div className="space-y-4">
        {currentSchedule.trips.map((trip) => (
          <Card key={trip.id} className={`p-6 border-2 ${getStatusColor(trip.status)}`}>
            {/* En-tête du trajet */}
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="w-5 h-5 text-slate-400" />
                  <p className="text-lg font-black text-slate-900">{trip.time}</p>
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(trip.status)}`}>
                    {getStatusText(trip.status)}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-slate-400" />
                  <p className="text-xl font-black text-slate-900">{trip.departure} → {trip.arrival}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-slate-600">{trip.vehicle}</p>
                <p className="text-xs text-slate-500">Porte {trip.gate}</p>
              </div>
            </div>

            {/* Détails du trajet */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-slate-400" />
                <div>
                  <p className="text-lg font-black text-slate-900">{trip.booked}/{trip.capacity}</p>
                  <p className="text-xs text-slate-500">Passagers</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-400" />
                <div>
                  <p className="text-sm font-bold text-slate-900">{trip.estimatedDuration}</p>
                  <p className="text-xs text-slate-500">Durée estimée</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Fuel className="w-4 h-4 text-slate-400" />
                <div>
                  <p className="text-sm font-bold text-slate-900">{trip.fuelLevel}</p>
                  <p className="text-xs text-slate-500">Carburant</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400" />
                <div>
                  <p className="text-xs font-bold text-slate-900">{trip.coordinatorPhone}</p>
                  <p className="text-xs text-slate-500">Coordinateur</p>
                </div>
              </div>
            </div>

            {/* Notes du chauffeur */}
            {trip.driverNotes && (
              <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm font-medium text-amber-800">{trip.driverNotes}</p>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              {trip.status === 'ready' && (
                <>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleStartTrip(trip)}
                    className="flex-1"
                  >
                    <Navigation className="w-4 h-4 mr-2" />
                    DÉMARRER CE TRAJET
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCallCoordinator(trip.coordinatorPhone)}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    APPELER
                  </Button>
                </>
              )}
              
              {trip.status === 'confirmed' && (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCallCoordinator(trip.coordinatorPhone)}
                    className="flex-1"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    CONTACTER LE COORDINATEUR
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedTrip(trip)}
                  >
                    DÉTAILS
                  </Button>
                </>
              )}

              {trip.status === 'available' && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCallCoordinator(trip.coordinatorPhone)}
                  className="flex-1"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  DEMANDER CE TRAJET
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Résumé de la journée */}
      <Card className="p-6 bg-slate-50 border-slate-200">
        <h3 className="text-lg font-black text-slate-900 mb-4">Résumé de la Journée</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-black text-emerald-600">
              {currentSchedule.trips.filter((t: Trip) => t.status === 'ready' || t.status === 'confirmed').length}
            </p>
            <p className="text-sm text-slate-600">Trajets confirmés</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-blue-600">
              {currentSchedule.trips.reduce((sum: number, t: Trip) => sum + t.booked, 0)}
            </p>
            <p className="text-sm text-slate-600">Passagers totaux</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-black text-amber-600">
              {currentSchedule.trips.filter((t: Trip) => t.driverNotes).length}
            </p>
            <p className="text-sm text-slate-600">Actions requises</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
