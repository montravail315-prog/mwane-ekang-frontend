'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs() {
  const pathname = usePathname();
  const pathSegments = pathname.split('/').filter(Boolean);

  if (pathSegments.length <= 1) return null;

  return (
    <nav className="flex items-center gap-2 mb-6 px-1">
      <Link 
        href="/" 
        className="text-slate-400 hover:text-indigo-600 transition-colors"
      >
        <Home size={14} />
      </Link>
      
      {pathSegments.map((segment, index) => {
        const href = `/${pathSegments.slice(0, index + 1).join('/')}`;
        const isLast = index === pathSegments.length - 1;
        
        // Capitaliser et nettoyer le nom (ex: "utilisateur-detail" -> "Utilisateur Detail")
        const label = segment
          .split('-')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');

        return (
          <React.Fragment key={href}>
            <ChevronRight size={14} className="text-slate-300" />
            {isLast ? (
              <span className="text-sm font-black text-slate-900 tracking-tight">
                {label}
              </span>
            ) : (
              <Link 
                href={href}
                className="text-sm font-bold text-slate-400 hover:text-indigo-600 transition-colors"
              >
                {label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
