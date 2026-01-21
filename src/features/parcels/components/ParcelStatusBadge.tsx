import React from 'react';
import Badge from '@/components/ui/Badge';
import { ParcelStatus } from '../types';

interface ParcelStatusBadgeProps {
  status: ParcelStatus;
  className?: string;
}

export default function ParcelStatusBadge({ status, className = '' }: ParcelStatusBadgeProps) {
  const config = {
    RECEIVED: { label: 'Reçu en Agence', variant: 'neutral' as const },
    LOADED: { label: 'Chargé (Bus)', variant: 'primary' as const },
    TRANSIT: { label: 'En Transit', variant: 'warning' as const },
    ARRIVED: { label: 'Arrivé à Destination', variant: 'success' as const },
    DELIVERED: { label: 'Livré au destinataire', variant: 'success' as const },
  };

  const { label, variant } = config[status];

  return (
    <Badge variant={variant} className={className}>
      {label}
    </Badge>
  );
}
