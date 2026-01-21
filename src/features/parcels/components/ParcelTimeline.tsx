import React from 'react';
import { ParcelStatus } from '../types';

interface Step {
  label: string;
  status: 'COMPLETED' | 'CURRENT' | 'PENDING';
  date: string;
}

interface ParcelTimelineProps {
  currentStatus: ParcelStatus;
  updatedAt: string;
}

export default function ParcelTimeline({ currentStatus, updatedAt }: ParcelTimelineProps) {
  const statusHierarchy: ParcelStatus[] = ['RECEIVED', 'LOADED', 'TRANSIT', 'ARRIVED', 'DELIVERED'];
  const currentIndex = statusHierarchy.indexOf(currentStatus);

  const steps: Step[] = [
    { label: 'Reçu au Guichet', status: 'PENDING', date: '-' },
    { label: 'Chargé dans le Bus', status: 'PENDING', date: '-' },
    { label: 'En Transit', status: 'PENDING', date: '-' },
    { label: 'Arrivé à Destination', status: 'PENDING', date: '-' },
    { label: 'Livré au Destinataire', status: 'PENDING', date: '-' },
  ];

  // Update steps based on currentStatus
  steps.forEach((step, i) => {
    if (i < currentIndex) {
      step.status = 'COMPLETED';
      step.date = 'Validé'; // Simplification pour le mock
    } else if (i === currentIndex) {
      step.status = 'CURRENT';
      step.date = new Date(updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
  });

  return (
    <div className="space-y-8 relative">
      {/* Timeline Line */}
      <div className="absolute left-[13px] top-2 bottom-6 w-0.5 bg-slate-100"></div>

      {steps.map((step, i) => (
        <div key={i} className="flex gap-6 relative">
          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] z-10 
            ${step.status === 'COMPLETED' ? 'bg-indigo-600 text-white' : 
              step.status === 'CURRENT' ? 'bg-indigo-100 text-indigo-600 ring-4 ring-indigo-50 animate-pulse' : 
              'bg-slate-100 text-slate-400'}`}>
            {step.status === 'COMPLETED' ? '✓' : i + 1}
          </div>
          <div>
            <p className={`font-black uppercase text-[10px] tracking-widest mb-1 
              ${step.status === 'PENDING' ? 'text-slate-300' : 'text-slate-400'}`}>
              {step.label}
            </p>
            <p className={`text-sm font-bold ${step.status === 'PENDING' ? 'text-slate-200' : 'text-slate-900'}`}>
              {step.date}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
