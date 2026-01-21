'use client';

import React, { useState } from 'react';
import { useForm, useFieldArray, Control } from 'react-hook-form';
import { Passenger } from '../types';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import SecurityBadge from '@/components/ui/SecurityBadge';
import { User, Phone, Luggage, CheckCircle, AlertCircle, Shield, CreditCard } from 'lucide-react';

interface BookingFormProps {
  selectedSeats: string[];
  onSubmit: (passengers: Passenger[]) => void;
  isLoading?: boolean;
}

interface FormValues {
  passengers: Passenger[];
}

export default function BookingForm({ selectedSeats, onSubmit, isLoading }: BookingFormProps) {
  const [showSuccess, setShowSuccess] = useState(false);
  const { register, control, handleSubmit, formState: { errors } } = useForm<FormValues>({
    defaultValues: {
      passengers: selectedSeats.map(seat => ({ seatNumber: seat, firstName: '', lastName: '', luggageCount: 0 }))
    }
  });

  const handleFormSubmit = (data: FormValues) => {
    onSubmit(data.passengers);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  // Calculer le prix total (exemple)
  const basePrice = 15000; // Prix de base en XAF
  const luggagePrice = 5000; // Prix par bagage supplémentaire
  const [totalLuggagePrice, setTotalLuggagePrice] = useState(0);
  const totalPrice = basePrice * selectedSeats.length + totalLuggagePrice;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Message de succès */}
      {showSuccess && (
        <div className="mb-6 flex items-center gap-3 p-4 bg-emerald-50 border-2 border-emerald-200 rounded-2xl animate-in slide-in-from-top-2 duration-300">
          <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />
          <div>
            <p className="text-emerald-800 font-bold text-lg">Informations enregistrées</p>
            <p className="text-emerald-700 text-sm">Les détails des passagers ont été sauvegardés avec succès</p>
          </div>
        </div>
      )}

      {/* Header avec progression */}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-black text-slate-900 mb-2">Informations des passagers</h3>
        <p className="text-lg text-slate-600 font-medium">Étape 2 sur 3 - Remplissez les informations pour {selectedSeats.length} passager{selectedSeats.length > 1 ? 's' : ''}</p>
      </div>

      {/* Récapitulatif du trajet */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-2xl border-2 border-indigo-100 mb-8">
        <h4 className="font-black text-indigo-900 text-lg mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Récapitulatif de votre réservation
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-xl border border-white/40">
            <p className="text-sm text-slate-600 mb-1">Sièges sélectionnés</p>
            <p className="font-black text-slate-900 text-lg">{selectedSeats.join(', ')}</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-white/40">
            <p className="text-sm text-slate-600 mb-1">Nombre de passagers</p>
            <p className="font-black text-slate-900 text-lg">{selectedSeats.length} personne{selectedSeats.length > 1 ? 's' : ''}</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-white/40">
            <p className="text-sm text-slate-600 mb-1">Prix de base</p>
            <p className="font-black text-slate-900 text-lg">{new Intl.NumberFormat('fr-GA', { style: 'currency', currency: 'XAF' }).format(basePrice * selectedSeats.length)}</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        {selectedSeats.map((seat, index) => (
          <div key={seat} className="bg-white/90 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-white/40">
            <div className="flex justify-between items-center mb-6 pb-4 border-b-2 border-slate-100">
              <h4 className="text-xl font-black text-slate-900 flex items-center gap-2">
                <User className="w-5 h-5 text-indigo-600" />
                Passager {index + 1}
              </h4>
              <span className="bg-indigo-100 text-indigo-800 font-black px-4 py-2 rounded-xl text-sm border-2 border-indigo-200">
                Siège {seat}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor={`firstName-${index}`} className="block text-sm font-black text-slate-900 flex items-center gap-2">
                  <User className="w-4 h-4 text-slate-600" />
                  Prénom *
                </label>
                <input 
                  id={`firstName-${index}`}
                  type="text"
                  placeholder="Ex: Jean"
                  {...register(`passengers.${index}.firstName` as const, { required: 'Ce champ est requis' })}
                  className="w-full h-12 px-4 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100 font-medium text-slate-900 bg-white transition-all"
                  aria-label={`Prénom du passager ${index + 1}`}
                  aria-required="true"
                />
                {errors.passengers?.[index]?.firstName && (
                  <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.passengers[index]?.firstName?.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor={`lastName-${index}`} className="block text-sm font-black text-slate-900 flex items-center gap-2">
                  <User className="w-4 h-4 text-slate-600" />
                  Nom *
                </label>
                <input 
                  id={`lastName-${index}`}
                  type="text"
                  placeholder="Ex: Dupont"
                  {...register(`passengers.${index}.lastName` as const, { required: 'Ce champ est requis' })}
                  className="w-full h-12 px-4 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100 font-medium text-slate-900 bg-white transition-all"
                  aria-label={`Nom du passager ${index + 1}`}
                  aria-required="true"
                />
                {errors.passengers?.[index]?.lastName && (
                  <p className="text-red-600 text-sm font-medium flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.passengers[index]?.lastName?.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor={`phone-${index}`} className="block text-sm font-black text-slate-900 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-600" />
                  Téléphone (Optionnel)
                </label>
                <input 
                  id={`phone-${index}`}
                  type="tel"
                  placeholder="+241 XX XX XX XX"
                  {...register(`passengers.${index}.phone` as const)}
                  className="w-full h-12 px-4 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100 font-medium text-slate-900 bg-white transition-all"
                  aria-label={`Téléphone du passager ${index + 1}`}
                />
                <p className="text-xs text-slate-500 mt-1">Utilisé pour vous contacter en cas de besoin</p>
              </div>

              <div className="space-y-2">
                <label htmlFor={`luggage-${index}`} className="block text-sm font-black text-slate-900 flex items-center gap-2">
                  <Luggage className="w-4 h-4 text-slate-600" />
                  Bagages
                </label>
                <select 
                  id={`luggage-${index}`}
                  {...register(`passengers.${index}.luggageCount` as const)}
                  className="w-full h-12 px-4 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100 font-medium text-slate-900 bg-white transition-all"
                  aria-label={`Nombre de bagages du passager ${index + 1}`}
                >
                  <option value="0">Aucun bagage</option>
                  <option value="1">1 Bagage (inclus)</option>
                  <option value="2">2 Bagages (+5 000 XAF)</option>
                  <option value="3">3 Bagages (+10 000 XAF)</option>
                </select>
              </div>
            </div>
            
            {/* Champ caché pour le numéro de siège */}
            <input type="hidden" {...register(`passengers.${index}.seatNumber` as const)} value={seat} />
          </div>
        ))}

        {/* Section sécurité et confiance */}
        <div className="bg-gradient-to-r from-emerald-50 to-blue-50 p-6 rounded-2xl border-2 border-emerald-200">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-6 h-6 text-emerald-600" />
            <h4 className="font-black text-emerald-900 text-lg">Garantie de sécurité</h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-white/40">
              <CreditCard className="w-5 h-5 text-blue-600" />
              <div>
                <p className="font-medium text-slate-900">Paiement sécurisé</p>
                <p className="text-sm text-slate-600">Chiffrement SSL à 256 bits</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-white/40">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              <div>
                <p className="font-medium text-slate-900">Données protégées</p>
                <p className="text-sm text-slate-600">Nous ne partageons jamais vos informations</p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <SecurityBadge type="secure" size="sm" />
            <SecurityBadge type="verified" size="sm" />
            <SecurityBadge type="guaranteed" size="sm" />
            <SecurityBadge type="certified" size="sm" />
          </div>
        </div>

        {/* Bouton de confirmation proéminent */}
        {selectedSeats.length > 0 && (
          <div className="flex flex-col items-center gap-4">
            <div className="text-center">
              <p className="text-sm text-slate-600 mb-2">Total à payer</p>
              <p className="text-3xl font-black text-indigo-600">
                {new Intl.NumberFormat('fr-GA', { style: 'currency', currency: 'XAF' }).format(totalPrice)}
              </p>
            </div>
            <Button 
              type="submit" 
              isLoading={isLoading}
              className="h-16 px-12 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-black text-xl text-lg min-h-[64px] min-w-[280px]"
              aria-label="Confirmer ma réservation et passer au paiement"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  Confirmer ma réservation
                </span>
              )}
            </Button>
            <p className="text-sm text-slate-500 text-center">
              En cliquant, vous acceptez nos conditions générales de vente
            </p>
          </div>
        )}
        
        {selectedSeats.length === 0 && (
          <div className="text-center py-12 bg-amber-50 border-2 border-amber-200 rounded-2xl">
            <AlertCircle className="w-12 h-12 text-amber-600 mx-auto mb-4" />
            <p className="text-amber-800 font-bold text-lg">Veuillez sélectionner au moins un siège</p>
            <p className="text-amber-700 text-sm mt-2">Retournez à l'étape précédente pour choisir vos places</p>
          </div>
        )}
      </form>
    </div>
  );
}
