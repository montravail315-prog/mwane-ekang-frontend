'use client';

import React from 'react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import Button from '@/components/ui/Button';

export default function BilletterieParametresPage() {
  const { user, logout } = useAuth();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-black text-gray-900 font-display">Paramètres du Guichet</h1>
        <p className="text-gray-500">Gérez votre session et les préférences de l&apos;imprimante.</p>
      </div>

      {/* Profil Agent */}
      <section className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-6">
        <h2 className="text-xl font-bold text-gray-900 border-b border-gray-50 pb-4">Profil de l&apos;Agent</h2>
        <div className="flex items-center gap-6">
           <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-3xl font-black">
              {user?.firstName?.[0]}{user?.lastName?.[0]}
           </div>
           <div>
              <p className="text-xl font-bold text-gray-900">{user?.firstName} {user?.lastName}</p>
              <p className="text-sm text-gray-500">{user?.email}</p>
              <span className="inline-block mt-2 px-3 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase rounded-full">
                 Agent de Billetterie
              </span>
           </div>
        </div>
      </section>

      {/* Paramètres Technique (Simulation) */}
      <section className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-6">
        <h2 className="text-xl font-bold text-gray-900 border-b border-gray-50 pb-4">Configuration Guichet</h2>
        
        <div className="space-y-4">
           <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
              <div>
                 <p className="font-bold text-gray-900 text-sm">Imprimante Thermique</p>
                 <p className="text-xs text-green-600 font-medium italic">Connectée (Star Micronics TSP100)</p>
              </div>
              <Button variant="outline" size="sm" className="w-auto">Tester</Button>
           </div>

           <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
              <div>
                 <p className="font-bold text-gray-900 text-sm">Station de Départ</p>
                 <p className="text-xs text-gray-500">Agence Libreville - Gare Routière</p>
              </div>
              <span className="text-[10px] font-black text-gray-400 uppercase">Principal</span>
           </div>
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-col gap-4">
         <Button 
            variant="outline" 
            className="w-full text-red-600 border-red-100 hover:bg-red-50 hover:border-red-200"
            onClick={logout}
         >
            Déconnexion de la session
         </Button>
         <p className="text-center text-[10px] text-gray-300 font-bold uppercase tracking-widest">
            ID Guichet: G-LBV-042 • Version 1.0.4
         </p>
      </div>
    </div>
  );
}
