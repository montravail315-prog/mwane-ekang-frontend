import React from 'react';
import { Shield, Lock, CheckCircle, Award } from 'lucide-react';

interface SecurityBadgeProps {
  type: 'secure' | 'verified' | 'guaranteed' | 'certified';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function SecurityBadge({ type, size = 'md', className = '' }: SecurityBadgeProps) {
  const badges = {
    secure: {
      icon: Lock,
      label: 'Paiement sécurisé',
      color: 'text-green-600 bg-green-50 border-green-200',
      description: 'Vos données sont protégées'
    },
    verified: {
      icon: CheckCircle,
      label: 'Vérifié',
      color: 'text-blue-600 bg-blue-50 border-blue-200',
      description: 'Service certifié'
    },
    guaranteed: {
      icon: Shield,
      label: 'Garanti',
      color: 'text-purple-600 bg-purple-50 border-purple-200',
      description: 'Satisfaction garantie'
    },
    certified: {
      icon: Award,
      label: 'Certifié',
      color: 'text-amber-600 bg-amber-50 border-amber-200',
      description: 'Normes de qualité'
    }
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs rounded-lg',
    md: 'px-3 py-1.5 text-sm rounded-xl',
    lg: 'px-4 py-2 text-base rounded-2xl'
  };

  const badge = badges[type];
  const Icon = badge.icon;

  return (
    <div 
      className={`
        inline-flex items-center gap-2 border font-medium transition-all hover:shadow-md
        ${badge.color} ${sizes[size]} ${className}
      `}
      title={badge.description}
    >
      <Icon className="w-4 h-4" />
      <span>{badge.label}</span>
    </div>
  );
}
