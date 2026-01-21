import React from 'react';

interface HeaderProps {
  title: string;
  className?: string;
}

export default function Header({ title, className = '' }: HeaderProps) {
  return (
    <header className={`sticky top-0 z-40 w-full px-6 py-4 backdrop-blur-md bg-white/40 border-b border-white/20 ${className}`}>
      <h1 className="text-xl font-black tracking-tight text-slate-900 font-display italic">{title}</h1>
    </header>
  );
}
