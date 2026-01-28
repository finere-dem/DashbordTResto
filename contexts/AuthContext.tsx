'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/types';
import { storage } from '@/lib/localStorage';
import { authService } from '@/lib/services/authService';
import { tokenStorage } from '@/lib/storage/tokens';

interface AuthContextType {
  user: User | null;
  restaurantId: number | null; // ID du restaurant (pour les appels API)
  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  isLoading: boolean;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [restaurantId, setRestaurantId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Charge le profil utilisateur depuis l'API
   */
  const loadProfile = async () => {
    try {
      if (tokenStorage.hasAccessToken()) {
        const profile = await authService.getProfile();
        setUser(profile);
        
        // Stocker dans localStorage pour la persistance
        storage.setUser(profile);
        
        // TODO: Récupérer restaurantId depuis le profil ou un autre endpoint
        // Pour l'instant, utiliser l'ID utilisateur comme fallback si RESTAURANT
        if (profile.role === 'manager' && profile.id) {
          // Si c'est un manager (RESTAURANT), utiliser l'ID comme restaurantId
          // ⚠️ Ceci est un fallback temporaire - devrait être récupéré depuis l'API
          const id = parseInt(profile.id);
          if (!isNaN(id)) {
            setRestaurantId(id);
          }
        }
      }
    } catch (error) {
      console.error('Error loading profile:', error);
      // En cas d'erreur, nettoyer les tokens
      tokenStorage.clearTokens();
      setUser(null);
      setRestaurantId(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Au chargement, vérifier si un token existe et charger le profil
    loadProfile();
  }, []);

  const login = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; message?: string }> => {
    try {
      setIsLoading(true);
      
      // ⚠️ Backend attend "username" et non "email"
      const loggedInUser = await authService.login({
        username: email,
        password,
      });

      setUser(loggedInUser);
      storage.setUser(loggedInUser);

      // Déterminer restaurantId
      if (loggedInUser.role === 'manager' && loggedInUser.id) {
        const id = parseInt(loggedInUser.id);
        if (!isNaN(id)) {
          setRestaurantId(id);
        }
      }

      return { success: true };
    } catch (error: any) {
      console.error('Login error:', error);
      setUser(null);
      setRestaurantId(null);

      const status = error?.response?.status;
      const requestUrl = error?.config?.baseURL 
        ? `${error.config.baseURL}${error.config.url}` 
        : error?.config?.url || 'Unknown URL';
      
      if (status === 401) {
        return { success: false, message: 'Identifiants invalides (401).' };
      }
      if (!error?.response) {
        const isCORS = error?.message?.includes('CORS') || error?.message?.includes('Network Error');
        return {
          success: false,
          message: `Impossible de joindre l'API (${isCORS ? 'CORS' : 'réseau'}). URL: ${requestUrl}. Vérifie NEXT_PUBLIC_API_URL et que le backend est accessible.`,
        };
      }
      return { 
        success: false, 
        message: `Erreur API (${status ?? 'unknown'}). URL: ${requestUrl}.` 
      };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      setRestaurantId(null);
      storage.setUser(null);
    }
  };

  const refreshProfile = async () => {
    await loadProfile();
  };

  return (
    <AuthContext.Provider value={{ user, restaurantId, login, logout, isLoading, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
