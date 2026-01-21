'use client';

import React, { useState } from 'react';
import { CheckCircle, X, Users, Car, AlertCircle } from 'lucide-react';

interface SeatMapProps {
  totalSeats: number;
  occupiedSeats: string[];
  selectedSeats: string[];
  onToggleSeat: (seatNumber: string) => void;
}

export default function SeatMap({ totalSeats, occupiedSeats, selectedSeats, onToggleSeat }: SeatMapProps) {
  const [lastSelectedSeat, setLastSelectedSeat] = useState<string | null>(null);
  
  // Générer les numéros de sièges avec rangées (A, B, C...) et colonnes (1, 2, 3...)
  const generateSeatLayout = () => {
    const seats = [];
    const rows = Math.ceil(totalSeats / 4); // 4 sièges par rangée (2-2)
    let seatNumber = 1;
    
    for (let row = 0; row < rows; row++) {
      const rowLetter = String.fromCharCode(65 + row); // A, B, C...
      const rowSeats = [];
      
      // 2 sièges à gauche
      for (let col = 1; col <= 2 && seatNumber <= totalSeats; col++) {
        rowSeats.push({
          id: `${rowLetter}${col}`,
          number: String(seatNumber++),
          position: 'left'
        });
      }
      
      // Couloir
      rowSeats.push({ id: `aisle-${row}`, number: '', position: 'aisle' });
      
      // 2 sièges à droite
      for (let col = 3; col <= 4 && seatNumber <= totalSeats; col++) {
        rowSeats.push({
          id: `${rowLetter}${col}`,
          number: String(seatNumber++),
          position: 'right'
        });
      }
      
      seats.push(rowSeats);
    }
    
    return seats;
  };

  const seatLayout = generateSeatLayout();

  const handleSeatClick = (seatId: string, seatNumber: string) => {
    const isOccupied = occupiedSeats.includes(seatNumber);
    if (!isOccupied) {
      onToggleSeat(seatNumber);
      setLastSelectedSeat(seatId);
      // Effacer le feedback après 2 secondes
      setTimeout(() => setLastSelectedSeat(null), 2000);
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-white/40">
      {/* Header amélioré */}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-black text-slate-900 mb-2 flex items-center justify-center gap-2">
          <Users className="w-6 h-6 text-indigo-600" />
          Sélectionnez votre siège
        </h3>
        <p className="text-slate-600 font-medium">Étape 1 sur 3 - Choisissez vos places</p>
      </div>
      
      {/* Légende améliorée avec icônes et contraste - Responsive */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-6 mb-6 sm:mb-8">
        <div className="flex items-center gap-2 bg-white p-2 sm:p-3 rounded-lg sm:rounded-xl border border-emerald-200 shadow-sm">
          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white border border-emerald-400 rounded-lg flex items-center justify-center">
            <span className="text-xs font-bold text-emerald-600">A1</span>
          </div>
          <span className="font-medium text-slate-900 text-sm">Libre</span>
        </div>
        <div className="flex items-center gap-2 bg-slate-100 p-2 sm:p-3 rounded-lg sm:rounded-xl border border-slate-300 shadow-sm">
          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-slate-300 rounded-lg flex items-center justify-center">
            <X className="w-3 h-3 sm:w-4 sm:h-4 text-slate-600" />
          </div>
          <span className="font-medium text-slate-700 text-sm">Occupé</span>
        </div>
        <div className="flex items-center gap-2 bg-indigo-50 p-2 sm:p-3 rounded-lg sm:rounded-xl border border-indigo-300 shadow-sm">
          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
          </div>
          <span className="font-medium text-indigo-900 text-sm">Sélectionné</span>
        </div>
      </div>

      {/* Bus avec rangées et colonnes structurées */}
      <div className="bg-gradient-to-b from-slate-50 to-slate-100 p-6 rounded-2xl border-2 border-slate-200">
        {/* Avant du bus */}
        <div className="w-full text-center mb-6 pb-4 border-b-2 border-dashed border-slate-300">
          <div className="flex items-center justify-center gap-2">
            <Car className="w-5 h-5 text-slate-400" />
            <span className="text-slate-500 font-bold text-sm uppercase tracking-wider">Avant du véhicule</span>
          </div>
        </div>
        
        {/* Grille structurée par rangées - Responsive */}
        <div className="space-y-2 sm:space-y-3">
          {seatLayout.map((row, rowIndex) => (
            <div key={rowIndex} className="flex items-center justify-center gap-1 sm:gap-2">
              {/* Indicateur de rangée - caché sur mobile */}
              <div className="hidden sm:flex w-8 h-8 bg-slate-200 rounded-lg items-center justify-center font-black text-slate-600 text-sm">
                {String.fromCharCode(65 + rowIndex)}
              </div>
              
              {/* Sièges de la rangée - Layout responsive */}
              <div className="flex items-center gap-1 sm:gap-2">
                {row.map((seat) => {
                  if (seat.position === 'aisle') {
                    return (
                      <div key={seat.id} className="w-8 h-8 sm:w-12 sm:h-8 flex items-center justify-center">
                        <div className="w-6 h-1 sm:w-8 h-1 bg-slate-300 rounded-full"></div>
                      </div>
                    );
                  }

                  const isOccupied = occupiedSeats.includes(seat.number);
                  const isSelected = selectedSeats.includes(seat.number);
                  const isLastSelected = lastSelectedSeat === seat.id;

                  return (
                    <button
                      key={seat.id}
                      onClick={() => handleSeatClick(seat.id, seat.number)}
                      disabled={isOccupied}
                      className={`
                        relative w-8 h-8 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center text-xs sm:text-sm font-black transition-all duration-200
                        ${isOccupied 
                          ? 'bg-slate-300 text-slate-500 cursor-not-allowed border border-slate-400' 
                          : isSelected
                            ? 'bg-indigo-600 text-white shadow-lg transform scale-105 border border-indigo-700 animate-pulse'
                            : 'bg-white border border-slate-300 text-slate-900 hover:border-indigo-500 hover:bg-indigo-50 hover:shadow-md'
                        }
                        ${isLastSelected && !isOccupied ? 'ring-2 sm:ring-4 ring-indigo-200 ring-offset-1 sm:ring-offset-2' : ''}
                      `}
                      aria-label={`Siège ${seat.id} ${isOccupied ? 'occupé' : isSelected ? 'sélectionné' : 'libre'}`}
                      aria-disabled={isOccupied}
                    >
                      {isOccupied ? (
                        <X className="w-3 h-3 sm:w-5 sm:h-5" />
                      ) : isSelected ? (
                        <CheckCircle className="w-3 h-3 sm:w-5 sm:h-5" />
                      ) : (
                        <span className="text-xs sm:text-sm">{seat.number}</span>
                      )}
                      
                      {/* Feedback visuel pour dernier siège cliqué - caché sur mobile */}
                      {isLastSelected && !isOccupied && (
                        <div className="hidden sm:block absolute -top-8 left-1/2 transform -translate-x-1/2 bg-emerald-600 text-white px-2 py-1 rounded-lg text-xs font-bold whitespace-nowrap animate-in slide-in-from-top-1 fade-in duration-200">
                          Siège {seat.id} {isSelected ? 'sélectionné' : 'retiré'} !
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
              
              {/* Indicateur de rangée à droite - caché sur mobile */}
              <div className="hidden sm:flex w-8 h-8 bg-slate-200 rounded-lg items-center justify-center font-black text-slate-600 text-sm">
                {String.fromCharCode(65 + rowIndex)}
              </div>
            </div>
          ))}
        </div>
        
        {/* Arrière du bus */}
        <div className="w-full text-center mt-6 pt-4 border-t-2 border-dashed border-slate-300">
          <div className="flex items-center justify-center gap-2">
            <Car className="w-5 h-5 text-slate-400 rotate-180" />
            <span className="text-slate-500 font-bold text-sm uppercase tracking-wider">Arrière</span>
          </div>
        </div>
      </div>

      {/* Message d'aide accessibilité */}
      <div className="mt-6 p-4 bg-amber-50 border-2 border-amber-200 rounded-xl">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-amber-800 font-bold text-sm">Accessibilité</p>
            <p className="text-amber-700 text-sm">Les sièges sont organisés par rangées (A, B, C...) et colonnes. Utilisez Tab pour naviguer et Entrée pour sélectionner.</p>
          </div>
        </div>
      </div>

      {/* Récapitulatif des sélections */}
      {selectedSeats.length > 0 && (
        <div className="mt-6 p-4 bg-indigo-50 border-2 border-indigo-200 rounded-xl">
          <p className="text-indigo-900 font-bold text-center">
            {selectedSeats.length} siège{selectedSeats.length > 1 ? 'x' : ''} sélectionné{selectedSeats.length > 1 ? 's' : ''} : {selectedSeats.join(', ')}
          </p>
        </div>
      )}
    </div>
  );
}
