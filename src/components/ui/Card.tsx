import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
}

export default function Card({ children, className = '', onClick, hover = false }: CardProps) {
  return (
    <div 
      onClick={onClick}
      className={`
        bg-white/70 backdrop-blur-lg border-2 border-white/40 rounded-3xl shadow-lg shadow-slate-200/50
        ${hover ? 'transition-all duration-300 hover:bg-white/90 hover:shadow-xl hover:shadow-slate-300/60 hover:-translate-y-1 hover:border-white/60' : ''} 
        ${onClick ? 'cursor-pointer active:scale-[0.98]' : ''}
        glass
        ${className}
      `}
    >
      {children}
    </div>
  );
}
