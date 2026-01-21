'use client';

import React from 'react';

export default function ControleurHistoriquePage() {
  const history = [
    { id: 1, time: '12:45', passenger: 'Jean-Marc Ekang', status: 'VALIDE', ticket: 'ME-8845' },
    { id: 2, time: '12:42', passenger: 'Awa Diallo', status: 'VALIDE', ticket: 'ME-4521' },
    { id: 3, time: '12:38', passenger: 'ID INCONNU', status: 'FRAUDE', ticket: 'XX-0000' },
  ];

  return (
    <div className="max-w-xl mx-auto py-8 space-y-6">
        <h1 className="text-2xl font-black text-gray-900">Historique des Scans</h1>
        <div className="space-y-4">
            {history.map(item => (
                <div key={item.id} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <div className="text-xs font-black text-gray-300">{item.time}</div>
                        <div>
                            <p className="font-bold text-gray-900">{item.passenger}</p>
                            <p className="text-[10px] font-black text-gray-400 uppercase">{item.ticket}</p>
                        </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${item.status === 'VALIDE' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                        {item.status}
                    </span>
                </div>
            ))}
        </div>
    </div>
  );
}
