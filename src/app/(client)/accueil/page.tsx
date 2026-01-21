'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Compass, Package, User, Ticket, Search, MapPin, Clock, Star } from 'lucide-react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function ClientHomePage() {
  const router = useRouter();

  const quickActions = [
    {
      title: 'Réserver un trajet',
      description: 'Trouver et réserver votre prochain voyage',
      icon: Compass,
      href: '/trajets',
      color: 'bg-indigo-100 text-indigo-600'
    },
    {
      title: 'Mes billets',
      description: 'Consulter vos réservations actives',
      icon: Ticket,
      href: '/billets',
      color: 'bg-emerald-100 text-emerald-600'
    },
    {
      title: 'Suivre colis',
      description: 'Localiser vos expéditions',
      icon: Package,
      href: '/mes-colis',
      color: 'bg-amber-100 text-amber-600'
    },
    {
      title: 'Mon profil',
      description: 'Gérer vos informations personnelles',
      icon: User,
      href: '/profil',
      color: 'bg-rose-100 text-rose-600'
    }
  ];

  const recentTrips = [
    {
      id: 1,
      from: 'Douala',
      to: 'Yaoundé',
      date: '2024-01-19',
      time: '08:30',
      price: '15,000 FCFA',
      status: 'actif'
    },
    {
      id: 2,
      from: 'Yaoundé',
      to: 'Douala',
      date: '2024-01-15',
      time: '14:00',
      price: '15,000 FCFA',
      status: 'terminé'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Hero Section with CTA */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-emerald-600 p-8 md:p-12 text-white shadow-2xl">
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-black mb-4">
            Bienvenue sur Mwane Ekang
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
            Votre plateforme de transport fiable et sécurisée pour tous vos voyages
          </p>
          
          {/* CTA Principal Proéminent */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button 
              size="lg" 
              className="bg-white text-indigo-600 hover:bg-gray-100 border-4 border-white/30 shadow-2xl hover:scale-105 transform transition-all duration-300 text-lg font-black px-12 py-4"
              onClick={() => router.push('/trajets')}
              aria-label="Réserver un trajet - Action principale"
            >
              <Compass className="w-6 h-6 mr-3" aria-hidden="true" />
              Réserver un trajet
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-4 border-white/40 text-white hover:bg-white/20 backdrop-blur-sm text-lg font-black px-8 py-4"
              onClick={() => router.push('/billets')}
              aria-label="Voir mes billets"
            >
              <Ticket className="w-6 h-6 mr-3" aria-hidden="true" />
              Mes billets
            </Button>
          </div>
          
          {/* Indicateurs de confiance */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span>Paiement sécurisé</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span>Annulation gratuite</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span>Support 24/7</span>
            </div>
          </div>
        </div>
        
        {/* Éléments décoratifs */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      {/* Quick Search - Simplifié */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Search className="w-6 h-6 text-indigo-600" aria-hidden="true" />
          <h2 className="text-xl font-black text-slate-900">Recherche Rapide</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Départ..."
            className="px-4 py-3 bg-white/60 backdrop-blur-lg border-2 border-white/40 rounded-2xl w-full focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            aria-label="Ville de départ"
            autoComplete="address-level1"
          />
          <input
            type="text"
            placeholder="Destination..."
            className="px-4 py-3 bg-white/60 backdrop-blur-lg border-2 border-white/40 rounded-2xl w-full focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            aria-label="Ville de destination"
            autoComplete="address-level1"
          />
          <Button onClick={() => router.push('/trajets')} aria-label="Rechercher un trajet">
            Rechercher
          </Button>
        </div>
      </Card>

      {/* Actions Secondaires - Navigation Horizontale */}
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 border border-white/40 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div 
            className="cursor-pointer group"
            onClick={() => router.push('/mes-colis')}
            role="button"
            tabIndex={0}
            aria-label="Suivre mes colis"
            onKeyDown={(e: React.KeyboardEvent) => e.key === 'Enter' && router.push('/mes-colis')}
          >
            <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-indigo-50 transition-all group-hover:border-indigo-200 border-2 border-transparent">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-amber-100 text-amber-600 group-hover:scale-110 transition-transform">
                <Package className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">
                  Suivre colis
                </h3>
                <p className="text-sm text-slate-600">
                  Localiser vos expéditions
                </p>
              </div>
            </div>
          </div>

          <div 
            className="cursor-pointer group"
            onClick={() => router.push('/profil')}
            role="button"
            tabIndex={0}
            aria-label="Gérer mon profil"
            onKeyDown={(e: React.KeyboardEvent) => e.key === 'Enter' && router.push('/profil')}
          >
            <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-indigo-50 transition-all group-hover:border-indigo-200 border-2 border-transparent">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-rose-100 text-rose-600 group-hover:scale-110 transition-transform">
                <User className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">
                  Mon profil
                </h3>
                <p className="text-sm text-slate-600">
                  Gérer vos informations
                </p>
              </div>
            </div>
          </div>

          <div 
            className="cursor-pointer group"
            onClick={() => router.push('/billets')}
            role="button"
            tabIndex={0}
            aria-label="Voir mes billets"
            onKeyDown={(e: React.KeyboardEvent) => e.key === 'Enter' && router.push('/billets')}
          >
            <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-indigo-50 transition-all group-hover:border-indigo-200 border-2 border-transparent">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-emerald-100 text-emerald-600 group-hover:scale-110 transition-transform">
                <Ticket className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">
                  Mes billets
                </h3>
                <p className="text-sm text-slate-600">
                  Vos réservations actives
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section Combinée : Voyages et Destinations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Trips */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black text-slate-900">Voyages Récents</h2>
            <Button variant="outline" size="sm" onClick={() => router.push('/trajets')}>
              Voir tout
            </Button>
          </div>
          <div className="space-y-4">
            {recentTrips.slice(0, 2).map((trip) => (
              <div key={trip.id} className="border border-slate-200 rounded-xl p-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span className="font-medium text-slate-900">
                        {trip.from} → {trip.to}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        trip.status === 'actif' 
                          ? 'bg-emerald-100 text-emerald-700' 
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        {trip.status === 'actif' ? 'Actif' : 'Terminé'}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{trip.date} • {trip.time}</span>
                      </div>
                      <span className="font-medium text-slate-900">{trip.price}</span>
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    variant={trip.status === 'actif' ? 'primary' : 'outline'}
                    onClick={() => router.push(`/trajets/${trip.id}`)}
                  >
                    {trip.status === 'actif' ? 'Suivre' : 'Détails'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Popular Destinations - Villes Gabonaises */}
      <Card className="p-6">
        <h2 className="text-xl font-black text-slate-900 mb-4">Destinations Populaires</h2>
        <div className="space-y-3">
          {[
            { city: 'Libreville', trips: 234, rating: 4.9, region: 'Estuaire' },
            { city: 'Port-Gentil', trips: 156, rating: 4.8, region: 'Ogooué-Maritime' },
            { city: 'Franceville', trips: 89, rating: 4.7, region: 'Haut-Ogooué' },
            { city: 'Oyem', trips: 67, rating: 4.6, region: 'Woleu-Ntem' },
            { city: 'Mouila', trips: 45, rating: 4.5, region: 'Ngounié' }
          ].map((destination, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-indigo-100">
              <div>
                <h3 className="font-black text-slate-900">{destination.city}</h3>
                <p className="text-sm text-slate-600">{destination.trips} trajets disponibles</p>
                <p className="text-xs text-slate-500 mt-1">{destination.region}</p>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-500 fill-current" />
                <span className="text-sm font-medium text-slate-900">{destination.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
      </div>
    </div>
  );
}
