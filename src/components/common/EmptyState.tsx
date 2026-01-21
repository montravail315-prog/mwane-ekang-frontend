import React from 'react';
import Button from '../ui/Button';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export default function EmptyState({
  title,
  description,
  icon = '🔍',
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white rounded-4xl border border-dashed border-slate-200">
      <div className="text-6xl mb-6 grayscale opacity-20 transform hover:scale-110 transition-transform duration-500 cursor-default">
        {icon}
      </div>
      <h3 className="text-xl font-black text-slate-900 mb-2 font-display">{title}</h3>
      <p className="text-slate-500 font-medium max-w-xs mx-auto mb-8">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="outline" className="w-auto px-8 rounded-2xl h-12 border-slate-200 text-slate-900 font-black">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
