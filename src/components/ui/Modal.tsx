'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'md',
}: ModalProps) {
  // Bloquer le scroll du body quand la modale est ouverte
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
      {/* Modal Content */}
      <div className={`
        relative z-50 w-full glass rounded-[32px] overflow-hidden
        shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-white/40
        duration-300 animate-in zoom-in-95 fade-in
        ${sizeClasses[size]}
      `}>
        {/* Header */}
        <div className="px-8 py-6 border-b border-white/20 flex items-center justify-between bg-white/20">
          <h2 className="text-xl font-black text-slate-900 tracking-tight font-display">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-white/40 transition-colors text-slate-400 hover:text-slate-900"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-8 overflow-y-auto max-h-[70vh]">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="px-8 py-6 border-t border-white/20 flex justify-end gap-3 bg-white/10">
            {footer}
          </div>
        )}
      </div>

      {/* Background overlay click to close */}
      <div className="absolute inset-0 -z-10" onClick={onClose}></div>
    </div>
  );
}
