'use client';

import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X, Info } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
  id: string;
  message: string;
  type: ToastType;
  onClose: (id: string) => void;
}

export default function Toast({ id, message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, 5000);
    return () => clearTimeout(timer);
  }, [id, onClose]);

  const config = {
    success: {
      icon: <CheckCircle2 className="text-emerald-500" size={20} />,
      bg: 'bg-emerald-50 border-emerald-100',
    },
    error: {
      icon: <AlertCircle className="text-rose-500" size={20} />,
      bg: 'bg-rose-50 border-rose-100',
    },
    info: {
      icon: <Info className="text-indigo-500" size={20} />,
      bg: 'bg-indigo-50 border-indigo-100',
    },
  };

  const { icon, bg } = config[type];

  return (
    <div 
      className={`
        flex items-center gap-3 p-4 rounded-2xl border shadow-xl shadow-slate-200/50 min-w-[300px] max-w-md
        animate-in slide-in-from-right-full slide-in-from-top-4 duration-500
        ${bg}
      `}
    >
      <div className="shrink-0">{icon}</div>
      <p className="flex-1 text-sm font-bold text-slate-900">{message}</p>
      <button 
        onClick={() => onClose(id)}
        className="text-slate-400 hover:text-slate-900 transition-colors"
      >
        <X size={16} />
      </button>
    </div>
  );
}
