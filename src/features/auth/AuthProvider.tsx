import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../../services/supabase';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthState>({ user: null, loading: true, error: null });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, loading: !!supabase, error: null });

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    let authEventReceived = false;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      authEventReceived = true;
      if (active) setState({ user: session?.user ?? null, loading: false, error: null });
    });
    supabase.auth.getSession().then(({ data, error }) => {
      if (active && !authEventReceived) {
        setState({ user: data.session?.user ?? null, loading: false, error: error?.message ?? null });
      }
    }).catch(() => {
      if (active && !authEventReceived) {
        setState({ user: null, loading: false, error: 'No se pudo recuperar la sesión.' });
      }
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
