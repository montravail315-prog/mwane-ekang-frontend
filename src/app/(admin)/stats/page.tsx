'use client';

import React from 'react';
import { LayoutDashboard, Users, Route, BarChart3, TrendingUp, Activity } from 'lucide-react';
import Card from '@/components/ui/Card';

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 mb-2">Tableau de Bord</h1>
        <p className="text-slate-600">Vue d'ensemble des statistiques et activités</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center">
              <Users className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">1,234</p>
              <p className="text-sm text-slate-600">Utilisateurs</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <Route className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">42</p>
              <p className="text-sm text-slate-600">Trajets Actifs</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">5,678</p>
              <p className="text-sm text-slate-600">Réservations</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-rose-600" />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-900">+12%</p>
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
            { action: 'Nouveau trajet créé', time: 'Il y a 2 minutes', icon: Route },
            { action: 'Utilisateur inscrit', time: 'Il y a 15 minutes', icon: Users },
            { action: 'Réservation confirmée', time: 'Il y a 1 heure', icon: BarChart3 },
            { action: 'Système mis à jour', time: 'Il y a 3 heures', icon: Activity },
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
    </div>
  );
}
