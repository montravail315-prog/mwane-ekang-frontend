'use client';

import React from 'react';
import Button from '../ui/Button';
import { useRouter } from 'next/navigation';

interface ErrorFallbackProps {
  error: Error;
  resetErrorBoundary: () => void;
}

export default function ErrorFallback({ error, resetErrorBoundary }: ErrorFallbackProps) {
  const router = useRouter();
  
  return (
    <div className="min-h-[400px] flex items-center justify-center p-6">
      <div className="bg-rose-50 p-10 rounded-4xl border border-rose-100 max-w-md text-center">
        <div className="w-20 h-20 bg-rose-100 text-rose-600 rounded-3xl flex items-center justify-center text-3xl mx-auto mb-6">
          🚨
        </div>
        <h2 className="text-2xl font-black text-slate-900 mb-2 font-display">Oups ! Une erreur est survenue</h2>
        <p className="text-rose-600/70 text-sm font-medium mb-8">
          {error.message || "Désolé pour ce désagrément. Nos techniciens ont été prévenus."}
        </p>
        <div className="space-y-3">
          <Button onClick={resetErrorBoundary} className="w-full bg-slate-900 text-white rounded-2xl h-14 font-black">
            RÉESSAYER
          </Button>
          <Button 
            variant="outline" 
            onClick={() => router.push('/')} 
            className="w-full border-slate-200 text-slate-400 h-14 font-black hover:text-slate-900"
          >
            RETOUR À L&apos;ACCUEIL
          </Button>
        </div>
      </div>
    </div>
  );
}
