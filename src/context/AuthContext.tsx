'use client';

import React, { createContext, useState, useEffect, useCallback } from 'react';
import Cookies from 'js-cookie';
import { jwtDecode, JwtPayload } from 'jwt-decode';
import { useRouter } from 'next/navigation';
import { authService } from '@/features/auth/services/auth.service';
import { User, LoginCredentials, RegisterData, UserRole } from '@/features/auth/types';

interface CustomJwtPayload extends JwtPayload {
  id?: string;
  sub?: string;
  email: string;
  role: string;
  firstName?: string;
  lastName?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Charger l'utilisateur depuis le token au montage
  useEffect(() => {
    const token = Cookies.get('token');
    if (token) {
      try {
        const decoded = jwtDecode<CustomJwtPayload>(token);
        // Supposons que le payload du token contient les infos utilisateur. Ajuster selon la structure réelle du backend.
        // Si les infos sont minimales, il faudra peut-être récupérer le profil via une requête API.
        setUser({
          id: decoded.id || decoded.sub || '',
          email: decoded.email,
          role: decoded.role as UserRole,
          firstName: decoded.firstName || '',
          lastName: decoded.lastName || '',
        });
      } catch (error) {
        console.error('Token invalide', error);
        Cookies.remove('token');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    try {
      const response = await authService.login(credentials);
      const { user, token } = response;
      
      Cookies.set('token', token, { expires: 7 }); // 7 jours
      setUser(user);
      
      // Redirection basée sur le rôle
      redirectUser(user.role);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterData) => {
    setIsLoading(true);
    try {
      const response = await authService.register(data);
      const { user, token } = response;
      
      Cookies.set('token', token, { expires: 7 });
      setUser(user);
      
      redirectUser(user.role);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = useCallback(() => {
    Cookies.remove('token');
    setUser(null);
    router.push('/login');
  }, [router]);

  const redirectUser = (role: string) => {
    switch (role) {
      case 'client':
        router.push('/accueil'); // Redirection vers l'accueil client
        break;
      case 'billetterie':
        router.push('/vente'); // Directement vers la vente
        break;
      case 'controleur':
        router.push('/historique'); // Directement vers l'historique
        break;
      case 'chauffeur':
        router.push('/planning'); // Directement vers le planning
        break;
      case 'admin':
        router.push('/gestion-trajets'); // Directement vers la gestion des trajets
        break;
      default:
        router.push('/');
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
