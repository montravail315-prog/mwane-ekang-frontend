'use client';

import React from 'react';
import Button from '@/components/ui/Button';

export default function AdminUsersPage() {
  const users = [
    { id: 1, name: 'Armand Meye', role: 'Agent Billetterie', email: 'armand@ekang.ga', status: 'Actif', lastActive: 'Il y a 2 min' },
    { id: 2, name: 'Serge Obiang', role: 'Chauffeur', email: 'serge@ekang.ga', status: 'En Trajet', lastActive: 'Il y a 45 min' },
    { id: 3, name: 'Alice Nse', role: 'Contrôleur', email: 'alice@ekang.ga', status: 'Actif', lastActive: 'Il y a 5 min' },
    { id: 4, name: 'Boris Mba', role: 'Admin', email: 'boris@ekang.ga', status: 'Actif', lastActive: 'En ligne' },
    { id: 5, name: 'Cynthia Ngone', role: 'Agent Billetterie', email: 'cynthia@ekang.ga', status: 'Inactif', lastActive: 'Il y a 2 jours' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-slate-900 font-display">Gestion du Personnel</h1>
          <p className="text-slate-500 font-medium">Administrez les comptes et les permissions de vos collaborateurs.</p>
        </div>
        <Button className="w-auto bg-slate-900 text-white shadow-xl shadow-slate-200">
          ➕ Ajouter un Collaborateur
        </Button>
      </div>

      <div className="bg-white rounded-4xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 bg-slate-50/50 border-b border-slate-100 flex gap-4">
           {['Tous', 'Admins', 'Chauffeurs', 'Agents', 'Contrôleurs'].map((tab, i) => (
             <button key={i} className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${i === 0 ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}>
                {tab}
             </button>
           ))}
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
               <tr className="bg-slate-50/30">
                  <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Utilisateur</th>
                  <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Rôle</th>
                  <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Statut</th>
                  <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Activité</th>
                  <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 text-right">Actions</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
               {users.map((u) => (
                  <tr key={u.id} className="group hover:bg-slate-50/50 transition-colors">
                     <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-black text-slate-500 uppercase">
                              {u.name[0]}
                           </div>
                           <div>
                              <p className="font-bold text-slate-900">{u.name}</p>
                              <p className="text-xs text-slate-400 font-medium">{u.email}</p>
                           </div>
                        </div>
                     </td>
                     <td className="px-8 py-5">
                        <span className="text-[10px] font-black text-slate-500 bg-slate-100 px-3 py-1 rounded-full uppercase">
                           {u.role}
                        </span>
                     </td>
                     <td className="px-8 py-5">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${u.status === 'Inactif' ? 'text-amber-600' : 'text-emerald-600'}`}>
                           <span className={`w-1.5 h-1.5 rounded-full ${u.status === 'Inactif' ? 'bg-amber-500' : 'bg-emerald-500'}`}></span>
                           {u.status}
                        </span>
                     </td>
                     <td className="px-8 py-5 text-xs font-bold text-slate-400 uppercase">
                        {u.lastActive}
                     </td>
                     <td className="px-8 py-5 text-right">
                        <button className="p-2 hover:bg-slate-100 rounded-xl transition-all text-slate-400 hover:text-slate-900">
                           ⚙️
                        </button>
                     </td>
                  </tr>
               ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-6 bg-slate-50/20 border-t border-slate-100 text-center">
           <button className="text-xs font-black text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors">
              Charger plus d&apos;utilisateurs
           </button>
        </div>
      </div>
    </div>
  );
}
