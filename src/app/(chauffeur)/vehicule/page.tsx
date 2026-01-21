'use client';

import React from 'react';
import { Bus, Users, Calendar, Fuel, CheckCircle } from 'lucide-react';
import Card from '@/components/ui/Card';

export default function ChauffeurVehiculePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-slate-900 mb-2">Mon Véhicule</h1>
        <p className="text-slate-600">Informations et état du véhicule assigné</p>
      </div>
      
      <Card className="p-8 relative overflow-hidden">
        <div className="relative z-10">
          <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-black uppercase flex items-center gap-1 w-fit">
            <CheckCircle className="w-3 h-3" />
            En service
          </span>
          <h2 className="text-4xl font-black text-slate-900 mt-4 flex items-center gap-3">
            <Bus className="w-8 h-8 text-emerald-600" />
            Bus #42
          </h2>
          <p className="text-slate-500 font-medium">Mercedes-Benz Tourismo • Plaque: G-785-AB</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-slate-600" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Capacité</p>
                <p className="text-lg font-black text-slate-900">55 Places</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-slate-600" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Dernier CT</p>
                <p className="text-lg font-black text-slate-900">12 Déc. 2025</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                <Fuel className="w-5 h-5 text-slate-600" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Prochaine Vidange</p>
                <p className="text-lg font-black text-slate-900">Dans 450 km</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-emerald-50 border-emerald-200">
        <div className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5" />
          <div>
            <h3 className="font-bold text-emerald-900 mb-2">Check-list Quotidienne</h3>
            <ul className="space-y-2 text-sm text-emerald-800">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Pression des pneus vérifiée
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Niveaux huile et liquide de refroidissement OK
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Propreté intérieure du véhicule
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
