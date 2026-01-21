'use client';

import React from 'react';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import Sidebar from '@/components/layout/Sidebar';
import GlassBackground from '@/components/ui/GlassBackground';
import { Home, Compass, Package, User } from 'lucide-react';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { label: 'Accueil', href: '/client', icon: Home },
    { label: 'Trajets', href: '/trajets', icon: Compass },
    { label: 'Colis', href: '/mes-colis', icon: Package },
    { label: 'Profil', href: '/profil', icon: User },
  ];

  return (
    <div className="flex h-screen overflow-hidden relative">
      <GlassBackground />
      <Sidebar 
        items={navItems} 
        title="Passager" 
        subtitle="Mwane Ekang" 
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header 
          title="Mwane Ekang" 
          className="lg:hidden bg-white text-slate-900 border-b border-slate-100 shrink-0" 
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
