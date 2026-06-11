'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface Session {
  token: string;
  user: { id: string; email: string; name?: string };
  workspace: { id: string; name: string; slug: string; plan?: string };
}

const SessionContext = createContext<{
  session: Session | null;
  setSession: (s: Session | null) => void;
  loading: boolean;
}>({ session: null, setSession: () => {}, loading: true });

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSessionState] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('silveira_session');
    if (stored) {
      try { setSessionState(JSON.parse(stored)); } catch {}
    }
    setLoading(false);
  }, []);

  const setSession = (s: Session | null) => {
    setSessionState(s);
    if (s) localStorage.setItem('silveira_session', JSON.stringify(s));
    else localStorage.removeItem('silveira_session');
  };

  return (
    <SessionContext.Provider value={{ session, setSession, loading }}>
      {children}
    </SessionContext.Provider>
  );
}

export const useSession = () => useContext(SessionContext);
