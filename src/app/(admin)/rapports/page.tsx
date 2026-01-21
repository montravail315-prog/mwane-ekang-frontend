'use client';

import React from 'react';
import Button from '@/components/ui/Button';

export default function AdminRapportsPage() {
  const reports = [
    { title: 'Bilan Financier Hebdomadaire', date: '15 Janv. 2026', type: 'PDF', size: '2.4 MB' },
    { title: 'Statistiques de Fréquentation - Lignes Nord', date: '14 Janv. 2026', type: 'XLSX', size: '1.1 MB' },
    { title: 'Performance des Guichets (Libreville)', date: '12 Janv. 2026', type: 'PDF', size: '3.8 MB' },
    { title: 'Incidents & Retards - Q4 2025', date: '05 Janv. 2026', type: 'PDF', size: '5.2 MB' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 font-display">Rapports & Archives</h1>
        <p className="text-slate-500 font-medium">Consultez et téléchargez les analyses détaillées de votre activité.</p>
      </div>

      <div className="bg-white rounded-4xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 bg-slate-50/30 border-b border-slate-100">
           <h2 className="text-lg font-black text-slate-900">Bibliothèque de Documents</h2>
        </div>
        
        <div className="divide-y divide-slate-50">
           {reports.map((report, i) => (
             <div key={i} className="p-6 flex items-center justify-between hover:bg-slate-50/50 transition-colors group">
                <div className="flex items-center gap-6">
                   <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black ${report.type === 'PDF' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
                      {report.type}
                   </div>
                   <div>
                      <p className="font-bold text-slate-900 group-hover:text-slate-900 transition-colors uppercase text-sm tracking-tight">{report.title}</p>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Généré le {report.date} • {report.size}</p>
                   </div>
                </div>
                <button className="w-10 h-10 bg-slate-100 text-slate-900 rounded-xl flex items-center justify-center font-bold hover:bg-slate-900 hover:text-white transition-all">
                   ↓
                </button>
             </div>
           ))}
        </div>
        
        <div className="p-10 text-center bg-slate-50/20">
           <Button variant="outline" className="w-auto border-slate-200 text-slate-400 font-black hover:border-slate-900 hover:text-slate-900">
              Générer un rapport personnalisé
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <div className="bg-slate-900 p-8 rounded-4xl text-white shadow-xl relative overflow-hidden group">
            <div className="relative z-10">
               <h3 className="text-xl font-black mb-2">Automatisation</h3>
               <p className="text-slate-400 text-sm mb-6">Recevez un bilan hebdomadaire tous les lundis à 08:00 par email.</p>
               <span className="inline-block px-3 py-1 bg-emerald-500 text-white text-[10px] font-black uppercase rounded-full">Activé</span>
            </div>
            <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 text-8xl opacity-10 pointer-events-none group-hover:rotate-12 transition-transform">📧</div>
         </div>
         
         <div className="bg-white p-8 rounded-4xl border border-slate-100 shadow-sm relative overflow-hidden group">
            <div className="relative z-10">
               <h3 className="text-xl font-black text-slate-900 mb-2">Stockage Cloud</h3>
               <p className="text-slate-500 text-sm mb-6">Vos données sont archivées et sécurisées pendant 10 ans.</p>
               <p className="text-xs font-bold text-slate-900 uppercase">Utilisation: 1.2 GB / 50 GB</p>
            </div>
            <div className="absolute top-1/2 -right-4 transform -translate-y-1/2 text-8xl opacity-5 pointer-events-none group-hover:scale-110 transition-transform">☁️</div>
         </div>
      </div>
    </div>
  );
}
