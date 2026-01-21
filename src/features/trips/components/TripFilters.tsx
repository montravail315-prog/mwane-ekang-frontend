'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { TripSearchFilters } from '../types';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

interface TripFiltersProps {
  onFilter: (filters: TripSearchFilters) => void;
  isLoading?: boolean;
}

export default function TripFilters({ onFilter, isLoading }: TripFiltersProps) {
  const { register, handleSubmit } = useForm<TripSearchFilters>();

  return (
    <form onSubmit={handleSubmit(onFilter)} className="bg-white p-6 rounded-lg shadow-md space-y-4 md:space-y-0 md:flex md:items-end md:gap-4">
      <div className="flex-1">
        <Input
          label="Départ"
          placeholder="Ville de départ (ex: Libreville)"
          {...register('departureCity')}
        />
      </div>
      <div className="flex-1">
        <Input
          label="Arrivée"
          placeholder="Ville d'arrivée (ex: Oyem)"
          {...register('arrivalCity')}
        />
      </div>
      <div className="flex-1">
        <Input
          label="Date"
          type="date"
          {...register('date')}
        />
      </div>
      <div className="md:w-auto">
        <Button type="submit" isLoading={isLoading} className="mt-4 md:mt-0">
          Rechercher
        </Button>
      </div>
    </form>
  );
}
