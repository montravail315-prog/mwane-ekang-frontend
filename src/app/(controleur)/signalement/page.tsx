'use client';

import React from 'react';
import Button from '@/components/ui/Button';

export default function ControleurSignalementPage() {
  return (
    <div className="max-w-xl mx-auto py-8 space-y-8">
        <div>
            <h1 className="text-2xl font-black text-gray-900">Signaler un Incident</h1>
            <p className="text-gray-500 text-sm">Signalez une fraude, un passager perturbateur ou un problème de billet.</p>
        </div>

        <div className="space-y-4">
            <Button variant="outline" className="w-full p-8 rounded-3xl border-rose-100 text-rose-600 flex flex-col items-center gap-2 hover:bg-rose-50">
                <span className="text-3xl">🚫</span>
                <span className="font-black uppercase tracking-widest text-xs">Fraude de Billet</span>
            </Button>
            
            <Button variant="outline" className="w-full p-8 rounded-3xl border-amber-100 text-amber-600 flex flex-col items-center gap-2 hover:bg-amber-50">
                <span className="text-3xl">👤</span>
                <span className="font-black uppercase tracking-widest text-xs">Passager Sans Billet</span>
            </Button>

            <Button variant="outline" className="w-full p-8 rounded-3xl border-gray-100 text-gray-600 flex flex-col items-center gap-2 hover:bg-gray-50">
                <span className="text-3xl">🆘</span>
                <span className="font-black uppercase tracking-widest text-xs">Autre Problème</span>
            </Button>
        </div>
    </div>
  );
}
