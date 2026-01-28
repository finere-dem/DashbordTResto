import { API_BASE_URL } from './config';

/**
 * Construit une URL absolue à partir d'un path API.
 * Exemple: apiUrl('/connexion') => https://.../connexion
 */
export function apiUrl(path: string) {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${p}`;
}

