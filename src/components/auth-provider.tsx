'use client';

import React, {createContext, useState, useEffect, ReactNode} from 'react';
import {useRouter} from 'next/navigation';
import type {User, Department} from '@/types';
import {MOCK_USERS} from '@/lib/mock-data';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, role: User['role'], department?: Department) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({children}: {children: ReactNode}) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Simulate checking for a logged-in user in localStorage
    try {
      const storedUser = localStorage.getItem('k-sight-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Could not parse user from localStorage', error);
      localStorage.removeItem('k-sight-user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (email: string, role: User['role'], department?: Department) => {
    setLoading(true);
    // Simulate finding user. In a real app, this would be a Firebase call.
    let foundUser = MOCK_USERS.find(
      (u) => u.email === email && u.role === role
    ) || {
      ...MOCK_USERS[0],
      email: email,
      role: role,
    };

    if (role === 'Department User' && department) {
        foundUser = { ...foundUser, department };
    }
    
    localStorage.setItem('k-sight-user', JSON.stringify(foundUser));
    setUser(foundUser);
    setLoading(false);
    router.push('/dashboard');
  };

  const logout = () => {
    setLoading(true);
    localStorage.removeItem('k-sight-user');
    setUser(null);
    setLoading(false);
    router.push('/login');
  };

  const value = {user, loading, login, logout};

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
