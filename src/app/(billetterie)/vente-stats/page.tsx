'use client';

import React from 'react';
import { Ticket, Package, TrendingUp, DollarSign, Activity, Calendar } from 'lucide-react';
import Card from '@/components/ui/Card';

export default function BilletterieDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 mb-2">Tableau de Bord</h1>
        <p className="text-slate-600">Vue d'ensemble des ventes et activités</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center">
              <Ticket className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">234</p>
              <p className="text-sm text-slate-600">Billets Vendus</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">2,450€</p>
              <p className="text-sm text-slate-600">Revenus</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center">
              <Package className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">56</p>
              <p className="text-sm text-slate-600">Colis Expédiés</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-rose-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">+8%</p>
              <p className="text-sm text-slate-600">Croissance</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6">
        <h2 className="text-lg font-black text-slate-900 mb-4">Activité Récente</h2>
        <div className="space-y-4">
          {[
            { action: 'Billet vendu - Douala → Yaoundé', time: 'Il y a 5 minutes', icon: Ticket },
            { action: 'Colis enregistré', time: 'Il y a 20 minutes', icon: Package },
            { action: 'Paiement confirmé', time: 'Il y a 45 minutes', icon: DollarSign },
            { action: 'Rapport journalier généré', time: 'Il y a 2 heures', icon: Activity },
          ].map((activity, index) => (
            <div key={index} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
              <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                <activity.icon className="w-5 h-5 text-slate-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-900">{activity.action}</p>
                <p className="text-sm text-slate-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <Card className="p-6">
        <h2 className="text-lg font-black text-slate-900 mb-4">Actions Rapides</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-colors text-left">
            <Ticket className="w-6 h-6 text-indigo-600 mb-2" />
            <p className="font-medium text-slate-900">Vendre un Billet</p>
            <p className="text-sm text-slate-600">Nouvelle vente</p>
          </button>
          <button className="p-4 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors text-left">
            <Package className="w-6 h-6 text-emerald-600 mb-2" />
            <p className="font-medium text-slate-900">Enregistrer Colis</p>
            <p className="text-sm text-slate-600">Nouveau colis</p>
          </button>
          <button className="p-4 bg-amber-50 hover:bg-amber-100 rounded-xl transition-colors text-left">
            <Calendar className="w-6 h-6 text-amber-600 mb-2" />
            <p className="font-medium text-slate-900">Voir Planning</p>
            <p className="text-sm text-slate-600">Trajets du jour</p>
          </button>
        </div>
      </Card>
    </div>
  );
}
