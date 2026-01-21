'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import Toast, { ToastType } from '@/components/ui/Toast';

interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}

interface ModalState {
  isOpen: boolean;
  content: ReactNode | null;
  title: string;
}

interface UIContextType {
  // Toasts
  showToast: (message: string, type?: ToastType) => void;
  success: (message: string) => void;
  error: (message: string) => void;
  
  // Modals
  openModal: (title: string, content: ReactNode) => void;
  closeModal: () => void;
  modal: ModalState;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export function UIProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    content: null,
    title: '',
  });

  // Toasts Logic
  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const success = (msg: string) => showToast(msg, 'success');
  const error = (msg: string) => showToast(msg, 'error');

  // Modal Logic
  const openModal = useCallback((title: string, content: ReactNode) => {
    setModal({ isOpen: true, title, content });
  }, []);

  const closeModal = useCallback(() => {
    setModal((prev) => ({ ...prev, isOpen: false }));
    // Délai pour laisser l'animation de sortie se terminer avant de vider le contenu
    setTimeout(() => {
      setModal({ isOpen: false, title: '', content: null });
    }, 300);
  }, []);

  return (
    <UIContext.Provider value={{ showToast, success, error, openModal, closeModal, modal }}>
      {children}
      
      {/* Container des Toasts */}
      <div className="fixed top-6 right-6 z-100 flex flex-col gap-3 pointer-events-none">
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto">
            <Toast {...t} onClose={removeToast} />
          </div>
        ))}
      </div>
    </UIContext.Provider>
  );
}

export function useUI() {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return context;
}
