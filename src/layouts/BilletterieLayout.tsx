'use client';

import React from 'react';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import Sidebar from '@/components/layout/Sidebar';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import GlassBackground from '@/components/ui/GlassBackground';
import { LayoutDashboard, Ticket, Package, Settings } from 'lucide-react';

export default function BilletterieLayout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { label: 'Dashboard', href: '/billetterie', icon: LayoutDashboard },
    { label: 'Vente', href: '/vente', icon: Ticket },
    { label: 'Colis', href: '/gestion-colis', icon: Package },
    { label: 'Paramètres', href: '/parametres', icon: Settings },
  ];

  return (
    <div className="flex h-screen overflow-hidden relative">
      <GlassBackground />
      <Sidebar 
        items={navItems} 
        title="Agent" 
        subtitle="Mwane Ekang" 
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header 
          title="Guichet Billetterie" 
          className="lg:hidden bg-indigo-600 text-white shrink-0" 
        />

        <main className="flex-1 overflow-y-auto p-4 lg:p-10">
          <div className="max-w-6xl mx-auto">
            <Breadcrumbs />
            <div className="pb-24 lg:pb-0">
               {children}
            </div>
          </div>
        </main>

        <BottomNav items={navItems} />
      </div>
    </div>
  );
}
