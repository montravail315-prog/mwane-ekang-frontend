'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface SuccessAnimationProps {
  message: string;
  submessage?: string;
  isVisible: boolean;
}

export default function SuccessAnimation({ message, submessage, isVisible }: SuccessAnimationProps) {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl p-8 max-w-md mx-4 text-center shadow-2xl transform scale-100 animate-pulse">
        <div className="mb-6">
          <CheckCircle2 className="w-20 h-20 text-emerald-500 mx-auto animate-bounce" />
        </div>
        <h2 className="text-2xl font-black text-gray-900 mb-3">{message}</h2>
        {submessage && (
          <p className="text-gray-600 font-medium">{submessage}</p>
        )}
      </div>
    </div>
  );
}
