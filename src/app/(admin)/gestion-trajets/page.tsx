'use client';

import React from 'react';
import Button from '@/components/ui/Button';

export default function AdminTrajetsPage() {
  const routes = [
    { id: 1, from: 'Libreville', to: 'Oyem', frequency: '3/jour', price: '15 000 F', status: 'Actif' },
    { id: 2, from: 'Libreville', to: 'Bitam', frequency: '2/jour', price: '18 000 F', status: 'Actif' },
    { id: 3, from: 'Libreville', to: 'Lambaréné', frequency: '5/jour', price: '7 000 F', status: 'Actif' },
    { id: 4, from: 'Libreville', to: 'Franceville', frequency: '1/jour', price: '25 000 F', status: 'Suspendu' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-slate-900 font-display">Gestion des Lignes</h1>
          <p className="text-slate-500 font-medium">Configurez les itinéraires, les horaires et la tarification du réseau.</p>
        </div>
        <Button className="w-auto bg-slate-900 text-white shadow-xl shadow-slate-200">
          ➕ Créer une Ligne
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {routes.map((route) => (
          <div key={route.id} className="bg-white p-8 rounded-4xl border border-slate-100 shadow-sm hover:shadow-md transition-all group relative overflow-hidden">
             <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110"></div>
             
             <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                   <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${route.status === 'Actif' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                      {route.status}
                   </span>
                   <span className="text-xl font-black text-slate-900">{route.price}</span>
                </div>

                <h3 className="text-xl font-black text-slate-900 mb-1">{route.from}</h3>
                <div className="flex items-center gap-2 text-slate-300 my-2">
                   <div className="h-px flex-1 bg-slate-100"></div>
                   <span className="text-lg">↓</span>
                   <div className="h-px flex-1 bg-slate-100"></div>
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-6">{route.to}</h3>

                <div className="flex justify-between items-center pt-6 border-t border-slate-50">
                   <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Fréquence: {route.frequency}</span>
                   <button className="text-slate-900 font-black text-xs hover:underline uppercase tracking-tighter">Éditer →</button>
                </div>
             </div>
          </div>
        ))}
        
        {/* Placeholder pour ajouter */}
        <button className="border-2 border-dashed border-slate-200 rounded-4xl p-8 flex flex-col items-center justify-center gap-4 text-slate-400 hover:border-slate-900 hover:text-slate-900 transition-all group">
           <span className="text-4xl group-hover:scale-110 transition-transform">➕</span>
           <span className="font-black uppercase text-xs tracking-widest">Ajouter un itinéraire</span>
        </button>
      </div>
    </div>
  );
}
