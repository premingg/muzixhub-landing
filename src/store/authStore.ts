import { create } from 'zustand';
import { supabase } from '@/integrations/supabase/client';
import type { User as SupabaseUser } from '@supabase/supabase-js';

export interface Profile {
  id: string;
  user_id: string;
  username: string;
  email: string;
  profile_image: string | null;
  created_at: string;
}

interface AuthState {
  user: SupabaseUser | null;
  profile: Profile | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  rolePending: boolean;
  isLoading: boolean;
  setUser: (user: SupabaseUser | null) => void;
  setProfile: (profile: Profile | null) => void;
  setLoading: (loading: boolean) => void;
  fetchProfile: (userId: string) => Promise<void>;
  checkAdmin: (userId: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  profile: null,
  isAuthenticated: false,
  isAdmin: false,
  rolePending: false,
  isLoading: true,

  setUser: (user) => set((state) => ({
    user,
    isAuthenticated: !!user,
    ...(state.user?.id !== user?.id && { profile: null, isAdmin: false, rolePending: !!user }),
  })),
  setProfile: (profile) => set({ profile }),
  setLoading: (isLoading) => set({ isLoading }),

  fetchProfile: async (userId: string) => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', userId)
      .single();
    if (data && get().user?.id === userId) set({ profile: data as Profile });
  },

  checkAdmin: async (userId: string) => {
    let allowed = false;
    try {
      const { data, error } = await supabase.rpc('has_role', {
        _user_id: userId,
        _role: 'admin',
      });
      allowed = !error && data === true;
    } finally {
      if (get().user?.id === userId) set({ isAdmin: allowed, rolePending: false });
    }
  },

  logout: async () => {
    await supabase.auth.signOut();
    set({ user: null, profile: null, isAuthenticated: false, isAdmin: false, rolePending: false });
  },
}));
