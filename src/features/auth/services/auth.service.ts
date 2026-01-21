import { AuthResponse, LoginCredentials, RegisterData, User, UserRole } from '../types';

// Fonction utilitaire pour simuler un délai réseau
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Fonction pour générer un token JWT simulé (compatible avec jwt-decode)
const generateMockToken = (user: User): string => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(
    JSON.stringify({
      id: user.id,
      email: user.email,
      role: user.role,
      firstName: user.firstName,
      lastName: user.lastName,
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7, // Expire dans 7 jours
    })
  );
  const signature = 'mock-signature';
  return `${header}.${payload}.${signature}`;
};

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    await delay(1000); // Simuler 1 seconde de chargement

    // Simulation basique : accepter n'importe quel email valide
    // Pour le test, on détermine le rôle basé sur l'email si possible, sinon 'client' par défaut
    let role: UserRole = 'client';
    if (credentials.email.includes('admin')) role = 'admin';
    else if (credentials.email.includes('agent')) role = 'billetterie'; // Ancien 'agent'
    else if (credentials.email.includes('billetterie')) role = 'billetterie';
    else if (credentials.email.includes('chauffeur')) role = 'chauffeur';
    else if (credentials.email.includes('controleur')) role = 'controleur';

    const mockUser: User = {
      id: 'mock-user-id-' + Math.random().toString(36).substr(2, 9),
      email: credentials.email,
      firstName: 'Utilisateur',
      lastName: 'Test',
      role: role,
    };

    return {
      user: mockUser,
      token: generateMockToken(mockUser),
    };
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    await delay(1000); // Simuler 1 seconde de chargement

    const mockUser: User = {
      id: 'mock-user-id-' + Math.random().toString(36).substr(2, 9),
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      role: data.role || 'client',
    };

    return {
      user: mockUser,
      token: generateMockToken(mockUser),
    };
  },
};
