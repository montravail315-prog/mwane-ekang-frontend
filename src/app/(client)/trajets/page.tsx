import React from 'react';
import TripList from '@/features/trips/components/TripList';
import SecurityBadge from '@/components/ui/SecurityBadge';

export default function TrajetsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header amélioré avec titre clair */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
          Réserver un trajet
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-6">
          Trouvez le meilleur bus pour votre voyage au Gabon
        </p>
        
        {/* Signaux de confiance */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <SecurityBadge type="secure" size="sm" />
          <SecurityBadge type="verified" size="sm" />
          <SecurityBadge type="guaranteed" size="sm" />
        </div>
      </div>
      
      {/* Contenu principal */}
      <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-6 md:p-8 border border-white/40 shadow-xl">
        <TripList />
      </div>
    </div>
  );
}
