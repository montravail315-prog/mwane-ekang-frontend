'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import SecurityBadge from '@/components/ui/SecurityBadge';
import { parcelService } from '@/features/parcels/services/parcel.service';
import { Parcel } from '@/features/parcels/types';
import ParcelTimeline from '@/features/parcels/components/ParcelTimeline';
import ParcelStatusBadge from '@/features/parcels/components/ParcelStatusBadge';
import { Package, Search, CheckCircle, AlertCircle, Clock, Truck } from 'lucide-react';

export default function ClientColisPage() {
  const [trackingId, setTrackingId] = useState('');
  const [parcel, setParcel] = useState<Parcel | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleTrack = async () => {
    if (!trackingId.trim()) {
      setError('Veuillez entrer un numéro de suivi');
      return;
    }
    
    setLoading(true);
    setError('');
    setSuccess(false);
    try {
      const result = await parcelService.getByTrackingNumber(trackingId);
      setParcel(result);
      setSuccess(true);
    } catch (err) {
      console.error(err);
      setError('Numéro de suivi invalide. Veuillez vérifier et réessayer.');
      setParcel(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTrack();
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 space-y-10 px-4 pb-24">
      {/* Header amélioré avec sous-titre et signaux de confiance */}
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-3">
          Suivre un Colis
        </h1>
        <p className="text-xl text-slate-600 font-medium mb-6">
          Entrez votre numéro de suivi pour localiser votre envoi
        </p>
        <p className="text-lg text-slate-500 mb-8">
          📍 Suivez vos envois en temps réel
        </p>
        
        {/* Signaux de confiance */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <SecurityBadge type="verified" size="sm" />
          <SecurityBadge type="guaranteed" size="sm" />
          <SecurityBadge type="secure" size="sm" />
        </div>
      </div>

      {/* Section de recherche améliorée */}
      <div className="bg-white/90 backdrop-blur-lg p-8 rounded-3xl shadow-xl shadow-indigo-100/20 border border-white/40">
        <div className="mb-6">
          <label htmlFor="tracking-input" className="block text-lg font-black text-slate-900 mb-3">
            Numéro de suivi
          </label>
          
          {/* Exemple visible au-dessus */}
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800 font-medium">
              💡 Exemple de format : <span className="font-bold text-lg">ME-45G2K1</span>
            </p>
          </div>
          
          {/* Champ et bouton - Layout responsive */}
          <div className="space-y-4">
            {/* Champ de saisie sur toute la largeur */}
            <input 
              id="tracking-input"
              type="text"
              placeholder="Entrez votre numéro ici" 
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value.toUpperCase())}
              onKeyPress={handleKeyPress}
              className="w-full h-16 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-lg font-semibold text-gray-900 bg-white"
              aria-label="Numéro de suivi du colis"
              aria-describedby="tracking-help"
            />
            
            {/* Bouton centré et bien visible sur mobile */}
            <Button 
              onClick={handleTrack} 
              isLoading={loading}
              size="lg" 
              className="w-full sm:w-auto h-16 px-8 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-black text-base mx-auto sm:mx-0"
              aria-label="Suivre mon colis"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Search className="w-5 h-5" />
                  Suivre mon colis
                </span>
              )}
            </Button>
          </div>
          {/* Aide contextuelle en dessous */}
          <div id="tracking-help" className="mt-2 text-sm text-slate-600 font-medium">
            💡 Format : 2 lettres, 5 caractères (ex: ME-45G2K1)
          </div>
        </div>

        {/* Messages de feedback améliorés */}
        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-50 border-2 border-red-200 rounded-2xl mb-4 animate-in slide-in-from-top-2 duration-300">
            <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
            <div>
              <p className="text-red-800 font-bold text-lg">Numéro invalide</p>
              <p className="text-red-700 text-sm mt-1">Veuillez vérifier votre saisie et réessayer</p>
            </div>
          </div>
        )}

        {success && parcel && (
          <div className="flex items-center gap-3 p-4 bg-emerald-50 border-2 border-emerald-200 rounded-2xl mb-4 animate-in slide-in-from-top-2 duration-300">
            <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />
            <div>
              <p className="text-emerald-800 font-bold text-lg">Colis trouvé</p>
              <p className="text-emerald-700 text-sm mt-1">Votre colis est en transit vers sa destination</p>
            </div>
          </div>
        )}
      </div>

      {/* Résultats de suivi améliorés */}
      {parcel && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          {/* Carte d'état principale */}
          <div className="bg-white/90 backdrop-blur-lg p-8 rounded-3xl border border-white/40 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <ParcelStatusBadge status={parcel.status} />
            </div>
            
            <div className="flex items-center gap-3 mb-6">
              <Package className="w-8 h-8 text-indigo-600" />
              <h2 className="text-2xl font-black text-slate-900">État de l'expédition</h2>
            </div>
            
            <ParcelTimeline currentStatus={parcel.status} updatedAt={parcel.updatedAt} />
          </div>

          {/* Informations destinataire améliorées */}
          <div className="bg-gradient-to-r from-slate-900 to-indigo-900 p-8 rounded-3xl text-white shadow-2xl flex justify-between items-center group overflow-hidden relative">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <Truck className="w-5 h-5 text-indigo-300" />
                <p className="text-xs font-black text-white/70 uppercase tracking-[0.2em]">Destinataire</p>
              </div>
              <p className="text-2xl font-black mb-2">{parcel.recipientName}</p>
              <div className="flex items-center gap-2 text-white/80">
                <Clock className="w-4 h-4" />
                <p className="text-sm font-medium">Point de retrait : Agence {parcel.destinationCity} Centre</p>
              </div>
            </div>
            <div className="text-6xl opacity-10 group-hover:scale-110 transition-transform relative z-10">📍</div>
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-600 rounded-full blur-3xl opacity-20 transition-all duration-700 group-hover:opacity-40"></div>
          </div>

          {/* Informations supplémentaires */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <h3 className="text-lg font-black text-slate-900 mb-4">Informations de suivi</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-slate-600 mb-1">Numéro de suivi</p>
                <p className="font-black text-slate-900">{trackingId}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Statut actuel</p>
                <ParcelStatusBadge status={parcel.status} />
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Date d'expédition</p>
                <p className="font-black text-slate-900">{new Date(parcel.createdAt).toLocaleDateString('fr-GA')}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Dernière mise à jour</p>
                <p className="font-black text-slate-900">{new Date(parcel.updatedAt).toLocaleDateString('fr-GA')}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
