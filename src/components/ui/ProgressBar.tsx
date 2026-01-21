import React from 'react';
import { Check, Circle } from 'lucide-react';

interface ProgressStep {
  id: string;
  label: string;
  status: 'completed' | 'active' | 'upcoming';
}

interface ProgressBarProps {
  steps: ProgressStep[];
  className?: string;
}

export default function ProgressBar({ steps, className = '' }: ProgressBarProps) {
  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-center justify-between relative">
        {/* Ligne de progression */}
        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-gray-200 z-0"></div>
        <div 
          className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-gradient-to-r from-indigo-500 to-emerald-500 z-0 transition-all duration-500"
          style={{
            width: `${(steps.filter(step => step.status === 'completed').length / (steps.length - 1)) * 100}%`
          }}
        ></div>
        
        {/* Étapes */}
        {steps.map((step, index) => (
          <div key={step.id} className="relative z-10 flex flex-col items-center">
            {/* Cercle de l'étape */}
            <div className={`
              w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
              ${step.status === 'completed' 
                ? 'bg-gradient-to-r from-indigo-500 to-emerald-500 text-white shadow-lg scale-110' 
                : step.status === 'active'
                ? 'bg-indigo-600 text-white shadow-lg scale-110 ring-4 ring-indigo-100'
                : 'bg-white text-gray-400 border-2 border-gray-300'
              }
            `}>
              {step.status === 'completed' ? (
                <Check className="w-5 h-5" />
              ) : (
                <Circle className="w-4 h-4" />
              )}
            </div>
            
            {/* Label de l'étape */}
            <div className="mt-2 text-center">
              <p className={`
                text-xs font-medium transition-colors
                ${step.status === 'completed' 
                  ? 'text-indigo-600' 
                  : step.status === 'active'
                  ? 'text-indigo-600 font-black'
                  : 'text-gray-500'
                }
              `}>
                {step.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
