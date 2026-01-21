/**
 * Configuration de base pour l'API.
 * L'URL de base est récupérée depuis les variables d'environnement (fichier .env).
 * Par défaut, elle pointe vers http://localhost:3000/api pour le développement local.
 */
import Cookies from 'js-cookie';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

/**
 * Interface pour les options de requête, étendant les options standard de fetch.
 */
interface RequestOptions extends RequestInit {
  headers?: Record<string, string>;
}

/**
 * Fonction générique pour effectuer des requêtes HTTP.
 * Elle gère :
 * - La construction de l'URL complète.
 * - L'ajout automatique des en-têtes (Content-Type).
 * - La gestion centralisée des erreurs (parsing des réponses d'erreur JSON).
 * 
 * @param endpoint - Le chemin de l'API (ex: '/trajets').
 * @param options - Options de configuration de la requête (method, headers, body, etc.).
 * @returns La réponse de l'API typée génériquement.
 */
async function fetcher<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;
  
  // En-têtes par défaut
  const defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  // Ajout automatique du token si présent (utilise les cookies uniquement)
  if (typeof window !== 'undefined') {
    const token = Cookies.get('token');
    if (token) {
      defaultHeaders['Authorization'] = `Bearer ${token}`;
    }
  }

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);

    // Si la réponse n'est pas OK (status code hors de 200-299), on lance une erreur.
    if (!response.ok) {
      let errorMessage = `Erreur HTTP: ${response.status}`;
      try {
        const errorBody = await response.json();
        // Si le backend renvoie un message d'erreur spécifique, on l'utilise.
        if (errorBody.message) errorMessage = errorBody.message;
      } catch {
        // Ignore l'erreur de parsing si le corps n'est pas du JSON valide
      }
      throw new Error(errorMessage);
    }

    // Gestion du code 204 No Content (pas de corps de réponse)
    if (response.status === 204) {
      return {} as T;
    }

    return await response.json();
  } catch (error) {
    console.error('Échec de la requête API:', error);
    throw error;
  }
}

/**
 * Objet API centralisé exportant les méthodes HTTP standard.
 * À utiliser dans les services ou composants pour interagir avec le backend.
 */
export const api = {
  /**
   * Effectue une requête GET.
   * @param endpoint - L'endpoint à appeler.
   * @param options - Options supplémentaires.
   */
  get: <T>(endpoint: string, options?: RequestOptions) =>
    fetcher<T>(endpoint, { ...options, method: 'GET' }),

  /**
   * Effectue une requête POST.
   * @param endpoint - L'endpoint à appeler.
   * @param body - Le corps de la requête (sera automatiquement converti en JSON).
   * @param options - Options supplémentaires.
   */
  post: <T>(endpoint: string, body: unknown, options?: RequestOptions) =>
    fetcher<T>(endpoint, { ...options, method: 'POST', body: JSON.stringify(body) }),

  /**
   * Effectue une requête PUT.
   * @param endpoint - L'endpoint à appeler.
   * @param body - Le corps de la requête.
   * @param options - Options supplémentaires.
   */
  put: <T>(endpoint: string, body: unknown, options?: RequestOptions) =>
    fetcher<T>(endpoint, { ...options, method: 'PUT', body: JSON.stringify(body) }),

  /**
   * Effectue une requête DELETE.
   * @param endpoint - L'endpoint à appeler.
   * @param options - Options supplémentaires.
   */
  delete: <T>(endpoint: string, options?: RequestOptions) =>
    fetcher<T>(endpoint, { ...options, method: 'DELETE' }),
};
