'use client';

import React from 'react';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import Sidebar from '@/components/layout/Sidebar';
import GlassBackground from '@/components/ui/GlassBackground';
import { QrCode, History, AlertTriangle } from 'lucide-react';

export default function ControleurLayout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { label: 'Scanner', href: '/controleur', icon: QrCode },
    { label: 'Historique', href: '/historique', icon: History },
    { label: 'Signalement', href: '/signalement', icon: AlertTriangle },
  ];

  return (
    <div className="flex h-screen overflow-hidden relative">
      <GlassBackground />
      <Sidebar 
        items={navItems} 
        title="Contrôleur" 
        subtitle="Mwane Ekang" 
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header 
          title="Contrôle de Billets" 
          className="lg:hidden bg-rose-600 text-white shrink-0" 
        />

        <main className="flex-1 overflow-y-auto p-4 lg:p-10">
          <div className="max-w-4xl mx-auto pb-24 lg:pb-0">
             {children}
          </div>
        </main>

        <BottomNav items={navItems} />
      </div>
    </div>
  );
}
