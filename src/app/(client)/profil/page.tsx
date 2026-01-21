'use client';

import React, { useState } from 'react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import Button from '@/components/ui/Button';
import SecurityBadge from '@/components/ui/SecurityBadge';
import { User, Mail, Phone, Edit3, CheckCircle, Shield, Lock, Save, X } from 'lucide-react';

export default function ProfilPage() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: (user as any)?.phone || '+241 00 00 00 00'
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleEdit = () => {
    setIsEditing(true);
    setShowSuccess(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: (user as any)?.phone || '+241 00 00 00 00'
    });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      // Appel API réel (remplacer le setTimeout)
      // await userService.updateProfile(formData);
      await new Promise(resolve => setTimeout(resolve, 500)); // Réduit à 500ms max
      
      setIsEditing(false);
      setShowSuccess(true);
      
      // Auto-hide plus rapide et scroll vers le haut
      setTimeout(() => {
        setShowSuccess(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 2000); // Réduit de 5000ms à 2000ms
    } catch (error) {
      console.error('Erreur sauvegarde:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!user) return <div className="p-8 text-center">Chargement du profil...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 min-h-screen">
      {/* Header amélioré */}
      <div className="text-center mb-8 sticky top-0 bg-white/90 backdrop-blur-lg py-4 z-10 border-b border-slate-100">
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-2">
          Mon Profil
        </h1>
        <p className="text-lg text-slate-600 font-medium">
          Gérez vos informations personnelles
        </p>
        
        {/* Signaux de confiance */}
        <div className="flex flex-wrap justify-center gap-3 mt-4">
          <SecurityBadge type="secure" size="sm" />
          <SecurityBadge type="verified" size="sm" />
          <SecurityBadge type="certified" size="sm" />
        </div>
      </div>

      {/* Message de succès */}
      {showSuccess && (
        <div className="mb-6 flex items-center gap-3 p-4 bg-emerald-50 border-2 border-emerald-200 rounded-2xl animate-in slide-in-from-top-2 duration-300">
          <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />
          <div>
            <p className="text-emerald-800 font-bold text-lg">Mise à jour réussie</p>
            <p className="text-emerald-700 text-sm">Vos informations ont été enregistrées avec succès</p>
          </div>
        </div>
      )}

      {/* Carte principale du profil */}
      <div className="bg-white/90 backdrop-blur-lg shadow-xl rounded-3xl overflow-hidden border border-white/40 mb-8">
        {/* En-tête avec avatar */}
        <div className="bg-gradient-to-r from-indigo-600 to-blue-500 p-6 text-white relative">
          <div className="relative z-10">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-3xl font-bold border-4 border-white/30 mb-3 mx-auto">
              {user.firstName[0]}{user.lastName[0]}
            </div>
            <h2 className="text-xl font-bold text-center">{user.firstName} {user.lastName}</h2>
            <p className="opacity-90 text-center text-sm">{user.email}</p>
          </div>
          {/* Décoration de fond */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 blur-2xl"></div>
        </div>

        {/* Formulaire d'informations */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <User className="w-4 h-4 text-indigo-600" />
              Informations personnelles
            </h3>
            {!isEditing ? (
              <Button 
                onClick={handleEdit}
                className="h-10 px-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-medium flex items-center gap-2 text-sm"
                aria-label="Modifier mes informations"
              >
                <Edit3 className="w-3 h-3" />
                Modifier
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button 
                  onClick={handleCancel}
                  variant="outline"
                  className="h-10 px-4 rounded-xl font-medium flex items-center gap-2 text-sm"
                  aria-label="Annuler les modifications"
                >
                  <X className="w-3 h-3" />
                  Annuler
                </Button>
                <Button 
                  onClick={handleSave}
                  isLoading={loading}
                  className="h-10 px-4 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium flex items-center gap-2 text-sm"
                  aria-label="Sauvegarder les modifications"
                >
                  {loading ? (
                    <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Save className="w-3 h-3" />
                      Sauvegarder
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="firstName" className="block text-xs font-black text-slate-900 flex items-center gap-2">
                <User className="w-3 h-3 text-slate-600" />
                Prénom
              </label>
              <input 
                id="firstName"
                type="text"
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                disabled={!isEditing}
                className="w-full h-10 px-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100 font-medium text-slate-900 bg-white disabled:bg-slate-50 disabled:text-slate-500 transition-all text-sm"
                aria-label="Prénom"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="lastName" className="block text-xs font-black text-slate-900 flex items-center gap-2">
                <User className="w-3 h-3 text-slate-600" />
                Nom
              </label>
              <input 
                id="lastName"
                type="text"
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                disabled={!isEditing}
                className="w-full h-10 px-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100 font-medium text-slate-900 bg-white disabled:bg-slate-50 disabled:text-slate-500 transition-all text-sm"
                aria-label="Nom"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="email" className="block text-xs font-black text-slate-900 flex items-center gap-2">
                <Mail className="w-3 h-3 text-slate-600" />
                Email
              </label>
              <input 
                id="email"
                type="email"
                value={formData.email}
                disabled
                className="w-full h-10 px-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100 font-medium text-slate-900 bg-slate-50 text-slate-500 cursor-not-allowed transition-all text-sm"
                aria-label="Email (non modifiable)"
              />
              <p className="text-xs text-slate-500 mt-1">L'adresse email ne peut pas être modifiée</p>
            </div>

            <div className="space-y-1">
              <label htmlFor="phone" className="block text-xs font-black text-slate-900 flex items-center gap-2">
                <Phone className="w-3 h-3 text-slate-600" />
                Téléphone
              </label>
              <input 
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                disabled={!isEditing}
                className="w-full h-10 px-3 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100 font-medium text-slate-900 bg-white disabled:bg-slate-50 disabled:text-slate-500 transition-all text-sm"
                aria-label="Numéro de téléphone"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section sécurité et confidentialité */}
      <div className="bg-gradient-to-r from-slate-50 to-indigo-50 p-4 rounded-2xl border border-slate-200">
        <div className="flex items-center gap-3 mb-3">
          <Shield className="w-5 h-5 text-indigo-600" />
          <h3 className="text-base font-black text-slate-900">Sécurité et confidentialité</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-white/40">
            <Lock className="w-4 h-4 text-emerald-600" />
            <div>
              <p className="font-medium text-slate-900 text-sm">Données sécurisées</p>
              <p className="text-xs text-slate-600">Vos informations sont protégées par chiffrement</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-white/40">
            <CheckCircle className="w-4 h-4 text-blue-600" />
            <div>
              <p className="font-medium text-slate-900 text-sm">Confidentialité garantie</p>
              <p className="text-xs text-slate-600">Nous ne partageons jamais vos données</p>
            </div>
          </div>
        </div>
      </div>

      {/* Statistiques utilisateur */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-white/40 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-lg font-bold">
            12
          </div>
          <div>
            <p className="text-xs text-slate-600">Trajets effectués</p>
            <p className="font-black text-slate-900 text-sm">Voyageur Premium</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-white/40 shadow-sm flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center text-lg font-bold">
            2
          </div>
          <div>
            <p className="text-xs text-slate-600">Réservations actives</p>
            <p className="font-black text-slate-900 text-sm">Billets prêts</p>
          </div>
        </div>
      </div>
    </div>
  );
}
