'use client';

import { createContext, useContext, useEffect, useState } from 'react';

/** Minimal user shape for demo (no Supabase). */
export interface DemoUser {
  email?: string | null;
  user_metadata?: { name?: string; role?: string } | null;
}

interface AuthContextType {
  user: DemoUser | null;
  session: null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string, name: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const DEMO_MESSAGE = 'Prijava i registracija nisu dostupne u demo verziji.';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  const signIn = async (_email: string, _password: string) => {
    return { error: new Error(DEMO_MESSAGE) as Error };
  };

  const signUp = async (_email: string, _password: string, _name: string) => {
    return { error: new Error(DEMO_MESSAGE) as Error };
  };

  const signOut = async () => {};

  const value: AuthContextType = {
    user,
    session: null,
    loading,
    signIn,
    signUp,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
