'use client';

import React, { useState } from 'react';
import { Phone, Navigation, AlertTriangle, Users, Clock, MapPin, CheckCircle } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function EnRoutePage() {
  const [tripStatus, setTripStatus] = useState<'preparation' | 'ready' | 'active' | 'incident' | 'completed'>('preparation');
  const [emergencyMode, setEmergencyMode] = useState(false);

  const handleStartPreparation = () => {
    setTripStatus('ready');
    console.log('Début de la préparation du trajet');
    // Notifier la base : "Chauffeur en préparation"
  };

  const handleStartTrip = () => {
    setTripStatus('active');
    console.log('Trajet officiellement démarré');
    // Notifier la base : "Trajet en cours - GPS tracking activé"
  };

  const handleCompleteTrip = () => {
    setTripStatus('completed');
    console.log('Trajet terminé');
    // Notifier la base : "Trajet terminé - Rapport à compléter"
  };

  const handleReportProblem = async (problemType: string) => {
    try {
      // 1. Changer l'état vers incident
      setTripStatus('incident');
      
      // 2. Notifier la base (simulation API)
      const reportData = {
        type: problemType,
        timestamp: new Date().toISOString(),
        location: 'GPS Coordinates Here', // À intégrer avec GPS
        tripId: 'TRIP-001',
        driverId: 'DRIVER-001',
        status: 'incident_reported'
      };
      
      console.log('🚨 SIGNALISATION ENVOYÉE À LA BASE:', reportData);
      
      // 3. Afficher confirmation au chauffeur
      alert(`🚨 ${problemType.toUpperCase()} signalé à la base\n\nLa base a été notifiée et va vous contacter.\nRestez en sécurité !`);
      
      // 4. Appeler automatiquement la base pour les urgences graves
      if (problemType === 'accident') {
        setTimeout(() => {
          if (confirm('🆘 VOULOIR-VOUS APPELER LA MAINTENANCE ?')) {
            window.open('tel:+237123456789');
          }
        }, 1000);
      }
      
    } catch (error) {
      console.error('❌ Erreur lors du signalement:', error);
      alert('❌ Erreur lors de l\'envoi du signalement. Veuillez réessayer ou appeler directement la base.');
    }
  };

  const handleEmergencyCall = () => {
    setEmergencyMode(true);
    setTripStatus('incident');
    console.log('🆘 APPEL D\'URGENCE VERS LA BASE');
    alert('🆘 APPEL D\'URGENCE EN COURS...\n\nVous allez être mis en relation avec la base.');
    window.open('tel:+237123456789');
  };

  return (
    <div className="space-y-4">
      {/* Header Ultra-Simple */}
      <div className="text-center py-4">
        <h1 className="text-2xl font-black text-slate-900 mb-1">
          {tripStatus === 'active' ? 'TRAJET EN COURS' : 
           tripStatus === 'incident' ? 'INCIDENT EN COURS' :
           tripStatus === 'completed' ? 'TRAJET TERMINÉ' :
           tripStatus === 'ready' ? 'PRÊT À PARTIR' : 'PRÉPARATION'}
        </h1>
        <p className="text-lg text-slate-600 font-medium">
          Douala → Yaoundé
        </p>
      </div>

      {/* Boutons de Contrôle par État */}
      <Card className={`p-8 text-center ${
        tripStatus === 'active' ? 'bg-emerald-50 border-emerald-200' :
        tripStatus === 'incident' ? 'bg-red-50 border-red-200' :
        tripStatus === 'completed' ? 'bg-blue-50 border-blue-200' :
        tripStatus === 'ready' ? 'bg-amber-50 border-amber-200' :
        'bg-slate-50 border-slate-200'
      }`}>
        {tripStatus === 'preparation' && (
          <Button
            variant="primary"
            size="lg"
            onClick={handleStartPreparation}
            className="w-full h-20 text-xl font-black"
          >
            <Navigation className="w-6 h-6 mr-3" />
            COMMENCER LA PRÉPARATION
          </Button>
        )}

        {tripStatus === 'ready' && (
          <Button
            variant="primary"
            size="lg"
            onClick={handleStartTrip}
            className="w-full h-20 text-xl font-black bg-emerald-600 hover:bg-emerald-700"
          >
            <Navigation className="w-6 h-6 mr-3" />
            DÉMARRER LE TRAJET
          </Button>
        )}

        {tripStatus === 'active' && (
          <Button
            variant="secondary"
            size="lg"
            onClick={handleCompleteTrip}
            className="w-full h-20 text-xl font-black bg-red-500 hover:bg-red-600 text-white"
          >
            <Clock className="w-6 h-6 mr-3" />
            TERMINER LE TRAJET
          </Button>
        )}

        {tripStatus === 'incident' && (
          <div className="space-y-3">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => setTripStatus('active')}
              className="w-full h-16 text-lg font-bold bg-amber-500 hover:bg-amber-600 text-white"
            >
              <Navigation className="w-5 h-5 mr-2" />
              REPRENDRE LE TRAJET
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleCompleteTrip}
              className="w-full h-16 text-lg font-bold border-red-300 text-red-700"
            >
              <Clock className="w-5 h-5 mr-2" />
              ANNULER LE TRAJET
            </Button>
          </div>
        )}
        
        {tripStatus === 'completed' && (
          <div className="text-center">
            <CheckCircle className="w-12 h-12 text-blue-600 mx-auto mb-3" />
            <p className="text-lg font-bold text-blue-900">Trajet terminé avec succès</p>
            <p className="text-sm text-blue-700 mt-1">Rapport envoyé à la base</p>
          </div>
        )}
        
        {tripStatus === 'active' && (
          <div className="mt-4 text-sm text-slate-600">
            Démarré à 08:30 • En route depuis 2h 15min
          </div>
        )}
      </Card>

      {/* Infos Essentielles (uniquement si en trajet) */}
      {(tripStatus === 'active' || tripStatus === 'incident') && (
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 text-center">
            <Users className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <p className="text-2xl font-black text-slate-900">18/20</p>
            <p className="text-sm text-slate-600">Passagers</p>
          </Card>
          
          <Card className="p-4 text-center">
            <MapPin className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <p className="text-lg font-black text-slate-900">Eska</p>
            <p className="text-sm text-slate-600">Prochain arrêt</p>
          </Card>
        </div>
      )}

      {/* Bouton d'Urgence */}
      <Card className={`p-6 ${emergencyMode ? 'bg-red-50 border-red-300 animate-pulse' : 'bg-amber-50 border-amber-200'}`}>
        <Button
          variant="outline"
          onClick={handleEmergencyCall}
          className={`w-full h-16 text-lg font-bold ${emergencyMode ? 'bg-red-500 text-white border-red-500' : 'border-amber-300 text-amber-700'}`}
        >
          <Phone className="w-5 h-5 mr-2" />
          {emergencyMode ? 'APPEL D\'URGENCE EN COURS...' : 'APPELER LA BASE'}
        </Button>
        
        {emergencyMode && (
          <div className="mt-3 text-center">
            <p className="text-sm font-bold text-red-700">
              Connexion avec la base en cours...
            </p>
          </div>
        )}
      </Card>

      {/* Zone de Signalement (uniquement si en trajet) */}
      {(tripStatus === 'active' || tripStatus === 'incident') && (
        <Card className="p-4 bg-amber-50 border-amber-200">
          <div className="text-center">
            <AlertTriangle className="w-8 h-8 text-amber-600 mx-auto mb-3" />
            <p className="font-bold text-amber-900 mb-2">Signaler un Problème</p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleReportProblem('moteur')}
                className="border-amber-300 text-amber-700"
              >
                Moteur
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleReportProblem('accident')}
                className="border-amber-300 text-amber-700"
              >
                Accident
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleReportProblem('passager')}
                className="border-amber-300 text-amber-700"
              >
                Passager
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleReportProblem('route')}
                className="border-amber-300 text-amber-700"
              >
                Route
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Instructions Simplifiées */}
      {tripStatus === 'preparation' && (
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="text-center">
            <Navigation className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-sm font-bold text-blue-900">
              Préparez votre véhicule et vérifications
            </p>
            <p className="text-xs text-blue-700 mt-1">
              Appuyez sur "Commencer la préparation" pour démarrer
            </p>
          </div>
        </Card>
      )}

      {tripStatus === 'ready' && (
        <Card className="p-4 bg-emerald-50 border-emerald-200">
          <div className="text-center">
            <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <p className="text-sm font-bold text-emerald-900">
              Préparations complétées
            </p>
            <p className="text-xs text-emerald-700 mt-1">
              Appuyez sur "Démarrer le trajet" pour commencer
            </p>
          </div>
        </Card>
      )}

      {/* Mode Conduite Auto-Explicatif */}
      <div className="text-center py-4">
        <p className="text-xs text-slate-500">
          Mode conduite : Interface simplifiée pour votre sécurité
        </p>
      </div>
    </div>
  );
}
