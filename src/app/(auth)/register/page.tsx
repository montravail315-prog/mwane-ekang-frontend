'use client';

import React from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useUI } from '@/context/UIContext';
import { registerSchema } from '@/features/auth/schemas';
import { RegisterData } from '@/features/auth/types';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

// Extended type for form including confirmPassword
interface RegisterForm extends RegisterData {
  confirmPassword: string;
}

export default function RegisterPage() {
  const { register: registerUser, isLoading } = useAuth();
  const { success, error: showError } = useUI();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: yupResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterForm) => {
    try {
      // Remove confirmPassword before sending to API
      const { confirmPassword, ...apiData } = data;
      await registerUser(apiData);
      success('Compte créé avec succès ! Redirection...');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Une erreur est survenue lors de l\'inscription';
      setError('root', {
        type: 'manual',
        message: errorMessage,
      });
      showError(errorMessage);
    }
  };

  return (
    <Card className="p-8 shadow-2xl border-none">
      <div className="mb-10 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-100 mb-6">
          <span className="text-2xl font-black">ME</span>
        </div>
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">
          Créer un compte
        </h2>
        <p className="mt-3 text-sm text-gray-500">
          Rejoignez Mwane Ekang ou{' '}
          <Link href="/login" className="font-bold text-indigo-600 hover:text-indigo-500 transition-colors">
            connectez-vous
          </Link>
        </p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
         {errors.root && (
          <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-1">
            <span className="text-xl">⚠️</span>
            <p className="text-xs font-bold text-rose-600">{errors.root.message}</p>
          </div>
        )}
        
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Prénom"
              type="text"
              placeholder="Jean"
              error={errors.firstName?.message}
              className="bg-gray-50/50 border-gray-100 h-12 rounded-xl"
              {...register('firstName')}
            />
            <Input
              label="Nom"
              type="text"
              placeholder="Dupont"
              error={errors.lastName?.message}
              className="bg-gray-50/50 border-gray-100 h-12 rounded-xl"
              {...register('lastName')}
            />
          </div>

          <Input
            label="Email"
            type="email"
            placeholder="votre@email.com"
            error={errors.email?.message}
            className="bg-gray-50/50 border-gray-100 h-12 rounded-xl"
            {...register('email')}
          />

          <Input
            label="Mot de passe"
            type="password"
            placeholder="********"
            error={errors.password?.message}
            className="bg-gray-50/50 border-gray-100 h-12 rounded-xl"
            {...register('password')}
          />

          <Input
            label="Confirmer le mot de passe"
            type="password"
            placeholder="********"
            error={errors.confirmPassword?.message}
            className="bg-gray-50/50 border-gray-100 h-12 rounded-xl"
            {...register('confirmPassword')}
          />
        </div>

        <div className="pt-2">
          <Button 
            type="submit" 
            isLoading={isLoading}
            size="lg"
            className="h-14 rounded-2xl font-black shadow-xl shadow-indigo-100"
          >
            S inscrire
          </Button>
        </div>

        <div className="pt-4 text-center">
          <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">
            En s&apos;inscrivant, vous acceptez nos CGU
          </p>
        </div>
      </form>
    </Card>
  );
}
