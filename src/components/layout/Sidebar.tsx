'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LucideIcon } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon?: LucideIcon;
}

interface SidebarProps {
  items: NavItem[];
  title: string;
  subtitle?: string;
}

export default function Sidebar({ items, title, subtitle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-72 h-screen sticky top-0 z-40">
      <div className="flex-1 flex flex-col m-4 rounded-[32px] glass overflow-hidden">
        {/* Brand */}
        <div className="p-8 pb-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-100">
              ME
            </div>
            <div>
              <h1 className="text-lg font-black text-slate-900 tracking-tight leading-tight uppercase font-display">{title}</h1>
              {subtitle && <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{subtitle}</p>}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {items.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            const Icon = item.icon;

            return (
              <Link 
                key={`${item.label}-${item.href}`} 
                href={item.href}
                className={`
                  flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all group relative
                  ${isActive 
                    ? 'text-indigo-600 bg-white/40 shadow-sm border border-white/50' 
                    : 'text-slate-400 hover:text-slate-900 hover:bg-white/20'}
                `}
              >
                {Icon && (
                  <Icon 
                    size={20} 
                    className={isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'} 
                  />
                )}
                <span>{item.label}</span>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-600 shadow-sm shadow-indigo-200"></div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User Card */}
        <div className="p-4">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/30 border border-white/20 backdrop-blur-md">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 text-[10px] font-black">
              AD
            </div>
            <div className="overflow-hidden">
              <p className="text-[11px] font-black text-slate-900 truncate tracking-tight uppercase">Admin</p>
              <p className="text-[9px] font-bold text-slate-400 truncate tracking-tight">admin@ekang.com</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
