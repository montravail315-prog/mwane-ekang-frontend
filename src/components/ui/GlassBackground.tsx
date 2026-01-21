'use client';

import React from 'react';

interface GlassBackgroundProps {
  children?: React.ReactNode;
  className?: string;
}

export default function GlassBackground({ children, className = '' }: GlassBackgroundProps) {
  return (
    <div className={`bg-white/80 backdrop-blur-lg border border-white/40 ${className}`}>
      {children}
    </div>
  );
}
