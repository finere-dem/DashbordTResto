'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/types';
import { storage } from '@/lib/localStorage';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = storage.getUser();
    setUser(savedUser);
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const mockUsers: User[] = [
      {
        id: '1',
        name: 'John Manager',
        email: 'manager@pos.com',
        role: 'manager',
      },
      {
        id: '2',
        name: 'Jane Cashier',
        email: 'cashier@pos.com',
        role: 'cashier',
      },
    ];

    const foundUser = mockUsers.find((u) => u.email === email);

    if (foundUser && password === 'password') {
      setUser(foundUser);
      storage.setUser(foundUser);
      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
    storage.setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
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
