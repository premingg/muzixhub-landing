import { ReactNode, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuthStore } from '@/store/authStore';

export function AuthProvider({ children }: { children: ReactNode }) {
  const { setUser, setLoading, fetchProfile, checkAdmin } = useAuthStore();

  useEffect(() => {
    // Supabase sends INITIAL_SESSION after restoring a persisted session.
    let pending: ReturnType<typeof setTimeout> | undefined;
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        const user = session?.user ?? null;
        clearTimeout(pending);
        setUser(user);
        setLoading(false);
        if (user) {
          // Keep database calls outside the auth callback's lock.
          pending = setTimeout(() => {
            void fetchProfile(user.id);
            void checkAdmin(user.id).catch(() => {
              // The store denies access when verification fails.
            });
          }, 0);
        }
      }
    );
    return () => {
      clearTimeout(pending);
      subscription.unsubscribe();
    };
  }, [setUser, setLoading, fetchProfile, checkAdmin]);

  return <>{children}</>;
}

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuthStore();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div role="status" aria-label="Checking your session" className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export function AdminRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isAdmin, rolePending, isLoading } = useAuthStore();

  if (isLoading || rolePending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div role="status" aria-label="Checking your session" className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/home" replace />;
  return <>{children}</>;
}
