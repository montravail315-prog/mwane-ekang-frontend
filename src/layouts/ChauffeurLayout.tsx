'use client';

import React from 'react';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import Sidebar from '@/components/layout/Sidebar';
import GlassBackground from '@/components/ui/GlassBackground';
import { Activity, Calendar, Bus, Users } from 'lucide-react';

export default function ChauffeurLayout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { label: 'Tableau de bord', href: '/chauffeur', icon: Activity },
    { label: 'Planning', href: '/planning', icon: Calendar },
    { label: 'Passagers', href: '/passagers', icon: Users },
    { label: 'Véhicule', href: '/vehicule', icon: Bus },
  ];

  return (
    <div className="flex h-screen overflow-hidden relative">
      <GlassBackground />
      <Sidebar 
        items={navItems} 
        title="Chauffeur" 
        subtitle="Mwane Ekang" 
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header 
          title="Espace Chauffeur" 
          className="lg:hidden bg-emerald-600 text-white shrink-0" 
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
