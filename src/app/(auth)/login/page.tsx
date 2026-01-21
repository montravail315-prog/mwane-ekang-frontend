'use client';

import React from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useUI } from '@/context/UIContext';
import { loginSchema } from '@/features/auth/schemas';
import { LoginCredentials } from '@/features/auth/types';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function LoginPage() {
  const { login, isLoading } = useAuth();
  const { success, error: showError } = useUI();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginCredentials>({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data: LoginCredentials) => {
    try {
      await login(data);
      success('Connexion réussie ! Redirection...');
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Une erreur est survenue lors de la connexion';
      setError('root', {
        type: 'manual',
        message: errorMessage,
      });
      showError(errorMessage);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-2xl shadow-xl shadow-indigo-100 mb-6 text-3xl">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
        </div>
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">
          Bienvenue à bord
        </h2>
        <p className="mt-2 text-sm text-gray-500 font-medium">
          Accédez à votre espace de gestion Mwane Ekang
        </p>
      </div>

      <div className="bg-white p-8 rounded-4xl shadow-2xl border border-gray-100 relative overflow-hidden group/card shadow-indigo-100/30">
        {/* Design elements */}
        <div className="absolute -top-12 -right-12 w-24 h-24 bg-indigo-600/5 rounded-full blur-2xl group-hover/card:bg-indigo-600/10 transition-colors"></div>

        <form className="space-y-6 relative z-10" onSubmit={handleSubmit(onSubmit)}>
          {errors.root && (
            <div className="bg-rose-50 border border-rose-100 text-rose-600 px-4 py-3 rounded-2xl text-xs font-bold animate-in slide-in-from-top-2 duration-300" role="alert">
              <span className="block sm:inline">{errors.root.message}</span>
            </div>
          )}
          
          <div className="space-y-4">
            <Input
              label="Adresse Email"
              type="email"
              placeholder="votre@email.com"
              error={errors.email?.message}
              {...register('email')}
              className="bg-gray-50 border-none h-14 px-6 rounded-2xl focus:ring-4 focus:ring-indigo-100 transition-all font-medium"
            />
            
            <Input
              label="Mot de passe"
              type="password"
              placeholder="••••••••"
              error={errors.password?.message}
              {...register('password')}
              className="bg-gray-50 border-none h-14 px-6 rounded-2xl focus:ring-4 focus:ring-indigo-100 transition-all font-medium"
            />
          </div>

          <div className="flex items-center justify-end">
            <Link href="/forgot-password" title="Mot de passe oublié ?" className="text-xs font-black text-indigo-400 hover:text-indigo-600 uppercase tracking-widest transition-colors">
              Mot de passe oublié ?
            </Link>
          </div>

          <Button 
             type="submit" 
             size="lg" 
             isLoading={isLoading}
             className="w-full py-6 text-lg font-black rounded-2xl shadow-xl shadow-indigo-100 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Se connecter
          </Button>
        </form>
      </div>

      {/* Demo Hints Section */}
      <div className="mt-12 space-y-4">
        <p className="text-center text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] mb-4">
          Comptes de Démonstration
        </p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { role: 'Admin', email: 'admin@ekang.ga' },
            { role: 'Billetterie', email: 'agent@ekang.ga' },
            { role: 'Chauffeur', email: 'chauffeur@ekang.ga' },
            { role: 'Contrôleur', email: 'controleur@ekang.ga' }
          ].map((demo, i) => (
            <div key={i} className="bg-white/50 backdrop-blur-sm p-3 rounded-2xl border border-gray-100 flex flex-col items-center shadow-sm">
              <p className="text-[10px] font-black text-indigo-500 uppercase">{demo.role}</p>
              <p className="text-[9px] text-gray-400 font-bold mt-0.5">{demo.email}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-[10px] text-gray-300 italic">Prenez n&apos;importe quel mot de passe.</p>
      </div>

      <div className="mt-8 text-center">
        <p className="text-xs text-gray-500">
          Pas encore de compte ?{' '}
          <Link href="/register" className="font-black text-indigo-600 hover:text-indigo-500 tracking-tight">
            Créer un accès
          </Link>
        </p>
      </div>
    </div>
  );
}
