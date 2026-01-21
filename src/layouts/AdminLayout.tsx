'use client';

import React from 'react';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import Sidebar from '@/components/layout/Sidebar';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import GlassBackground from '@/components/ui/GlassBackground';
import { LayoutDashboard, Users, Route, BarChart3 } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { label: 'Stats', href: '/admin', icon: LayoutDashboard },
    { label: 'Utilisateurs', href: '/utilisateurs', icon: Users },
    { label: 'Lignes', href: '/gestion-trajets', icon: Route },
    { label: 'Rapports', href: '/rapports', icon: BarChart3 },
  ];

  return (
    <div className="flex h-screen overflow-hidden relative">
      <GlassBackground />
      {/* Sidebar Desktop */}
      <Sidebar 
        items={navItems} 
        title="Admin" 
        subtitle="Mwane Ekang" 
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header Mobile / Search Bar Desktop Placeholder */}
        <Header 
          title="Console d'Administration" 
          className="lg:hidden bg-slate-900 text-white shrink-0" 
        />

        <main className="flex-1 overflow-y-auto p-4 lg:p-10">
          <div className="max-w-6xl mx-auto">
            <Breadcrumbs />
            <div className="pb-24 lg:pb-0">
               {children}
            </div>
          </div>
        </main>

        {/* Bottom Nav Mobile */}
        <BottomNav items={navItems} />
      </div>
    </div>
  );
}
