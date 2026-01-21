'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LucideIcon } from 'lucide-react';

interface NavItem {
  label: string;
  icon?: LucideIcon;
  href: string;
}

interface BottomNavProps {
  items: NavItem[];
}

export default function BottomNav({ items }: BottomNavProps) {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-6 left-6 right-6 z-50 glass rounded-[28px] overflow-hidden">
      <div className="flex items-center justify-around h-16 w-full px-2">
        {items.map((item, index) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={`${item.label}-${item.href}`}
              href={item.href}
              className={`
                flex flex-col items-center justify-center w-full h-full transition-all gap-1 relative
                ${isActive ? 'text-indigo-600' : 'text-slate-400'}
              `}
            >
              {Icon && <Icon size={20} className={isActive ? 'animate-in zoom-in-75 duration-300' : ''} />}
              <span className={`text-[10px] font-black uppercase tracking-tight ${isActive ? 'scale-105' : ''}`}>
                {item.label}
              </span>
              {isActive && (
                <div className="absolute top-0 w-8 h-1 bg-indigo-600 rounded-b-full shadow-sm shadow-indigo-100"></div>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
