/**
 * Gestion sécurisée des tokens JWT (access_token et refresh_token)
 * Protection SSR : vérifie toujours typeof window avant d'accéder à localStorage
 */

const ACCESS_TOKEN_KEY = 'malieats_access_token';
const REFRESH_TOKEN_KEY = 'malieats_refresh_token';

export const tokenStorage = {
  /**
   * Récupère l'access token depuis localStorage
   * @returns L'access token ou null si non disponible ou en SSR
   */
  getAccessToken(): string | null {
    if (typeof window === 'undefined') return null;
    try {
      return localStorage.getItem(ACCESS_TOKEN_KEY);
    } catch (error) {
      console.error('Error getting access token:', error);
      return null;
    }
  },

  /**
   * Récupère le refresh token depuis localStorage
   * @returns Le refresh token ou null si non disponible ou en SSR
   */
  getRefreshToken(): string | null {
    if (typeof window === 'undefined') return null;
    try {
      return localStorage.getItem(REFRESH_TOKEN_KEY);
    } catch (error) {
      console.error('Error getting refresh token:', error);
      return null;
    }
  },

  /**
   * Stocke l'access token dans localStorage
   * @param token L'access token à stocker
   */
  setAccessToken(token: string): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(ACCESS_TOKEN_KEY, token);
    } catch (error) {
      console.error('Error setting access token:', error);
    }
  },

  /**
   * Stocke le refresh token dans localStorage
   * @param token Le refresh token à stocker
   */
  setRefreshToken(token: string): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(REFRESH_TOKEN_KEY, token);
    } catch (error) {
      console.error('Error setting refresh token:', error);
    }
  },

  /**
   * Stocke les deux tokens en une seule opération
   * @param accessToken L'access token
   * @param refreshToken Le refresh token
   */
  setTokens(accessToken: string, refreshToken: string): void {
    this.setAccessToken(accessToken);
    this.setRefreshToken(refreshToken);
  },

  /**
   * Supprime tous les tokens
   */
  clearTokens(): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.removeItem(ACCESS_TOKEN_KEY);
      localStorage.removeItem(REFRESH_TOKEN_KEY);
    } catch (error) {
      console.error('Error clearing tokens:', error);
    }
  },

  /**
   * Vérifie si un access token est présent
   * @returns true si un token existe, false sinon
   */
  hasAccessToken(): boolean {
    return this.getAccessToken() !== null;
  },
};
