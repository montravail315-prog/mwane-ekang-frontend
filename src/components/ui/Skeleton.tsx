import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular' | 'card' | 'trip' | 'button';
  lines?: number;
}

export default function Skeleton({ className = '', variant = 'rectangular', lines = 1 }: SkeletonProps) {
  const baseClasses = 'animate-pulse bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 bg-[length:200%_100%] animate-shimmer';
  
  const variantClasses = {
    text: 'h-4 w-full rounded-lg',
    circular: 'rounded-full',
    rectangular: 'rounded-2xl',
    card: 'h-32 w-full rounded-3xl',
    trip: 'h-28 w-full rounded-3xl',
    button: 'h-12 w-full rounded-2xl',
  };

  if (variant === 'text' && lines > 1) {
    return (
      <div className={`space-y-2 ${className}`}>
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={`${baseClasses} ${variantClasses[variant]} ${i === lines - 1 ? 'w-3/4' : 'w-full'}`}
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
    );
  }

  return (
    <div 
      className={`
        ${baseClasses} 
        ${variantClasses[variant]} 
        ${className}
      `} 
    />
  );
}
