'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  auth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  type User as FirebaseUser,
} from '@/lib/firebase';

export interface User {
  uid: string;
  email?: string | null;
  phoneNumber?: string | null;
  displayName?: string | null;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email?: string, password?: string) => Promise<void>;
  register: (email?: string, password?: string, displayName?: string) => Promise<void>;
  loginWithPhone: (phone?: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribe = () => {};

    if (auth) {
      try {
        unsubscribe = onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
          if (firebaseUser) {
            setUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              phoneNumber: firebaseUser.phoneNumber,
              displayName: firebaseUser.displayName || 'Taj Member',
            });
          } else {
            // Check local fallback
            const savedUser = localStorage.getItem('demo_user');
            if (savedUser) {
              try {
                setUser(JSON.parse(savedUser));
              } catch (e) {
                setUser(null);
              }
            } else {
              setUser(null);
            }
          }
          setLoading(false);
        });
      } catch (err) {
        console.warn('Auth state error, falling back:', err);
        setLoading(false);
      }
    } else {
      const savedUser = localStorage.getItem('demo_user');
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (e) {
          setUser(null);
        }
      }
      setLoading(false);
    }

    return () => unsubscribe();
  }, []);

  const login = async (email?: string, password?: string) => {
    if (auth && email && password) {
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const fbUser = userCredential.user;
        setUser({
          uid: fbUser.uid,
          email: fbUser.email,
          displayName: fbUser.displayName || 'Taj Member',
        });
        return;
      } catch (err) {
        console.warn('Firebase login fallback to demo session:', err);
      }
    }
    const demoUser = { uid: 'demo123', email: email || 'customer@tajmahal.com', displayName: 'Taj Member' };
    setUser(demoUser);
    localStorage.setItem('demo_user', JSON.stringify(demoUser));
  };

  const register = async (email?: string, password?: string, displayName?: string) => {
    if (auth && email && password) {
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const fbUser = userCredential.user;
        setUser({
          uid: fbUser.uid,
          email: fbUser.email,
          displayName: displayName || fbUser.displayName || 'Taj Member',
        });
        return;
      } catch (err) {
        console.warn('Firebase registration fallback to demo session:', err);
      }
    }
    const demoUser = { uid: 'demo123', email: email || 'customer@tajmahal.com', displayName: displayName || 'Taj Member' };
    setUser(demoUser);
    localStorage.setItem('demo_user', JSON.stringify(demoUser));
  };

  const loginWithPhone = async (phone?: string) => {
    const demoUser = { uid: 'demo123', phoneNumber: phone || '+201000000000', displayName: 'Taj Mobile Member' };
    setUser(demoUser);
    localStorage.setItem('demo_user', JSON.stringify(demoUser));
  };

  const logout = async () => {
    if (auth) {
      try {
        await signOut(auth);
      } catch (e) {
        console.warn(e);
      }
    }
    setUser(null);
    localStorage.removeItem('demo_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, loginWithPhone, logout }}>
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
