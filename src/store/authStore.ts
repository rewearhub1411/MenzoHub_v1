import { create } from 'zustand';
import { User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';

interface AuthState {
    user: User | null;
    isAdmin: boolean;
    isLoading: boolean;
    setUser: (user: User | null) => void;
    setAdmin: (isAdmin: boolean) => void;
    initialize: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isAdmin: false,
    isLoading: true,
    setUser: (user) => set({ user, isLoading: false }),
    setAdmin: (isAdmin) => set({ isAdmin }),
    initialize: async () => {
        // Check current session
        const { data: { session } } = await supabase.auth.getSession();
        const user = session?.user ?? null;

        // Sync session to cookies for Server Actions immediately
        if (session && typeof document !== 'undefined') {
            document.cookie = `sb-access-token=${session.access_token}; path=/; max-age=3600; SameSite=Lax`;
            document.cookie = `sb-refresh-token=${session.refresh_token}; path=/; max-age=3600; SameSite=Lax`;
        }

        let isAdmin = false;
        if (user) {
            const { data } = await supabase
                .from('profiles')
                .select('is_admin')
                .eq('id', user.id)
                .single();
            isAdmin = !!data?.is_admin;
        }

        set({ user, isAdmin, isLoading: false });

        // Listen for changes
        supabase.auth.onAuthStateChange(async (_event, session) => {
            const newUser = session?.user ?? null;
            let newIsAdmin = false;

            // Sync session to cookies for Server Actions
            if (session && typeof document !== 'undefined') {
                document.cookie = `sb-access-token=${session.access_token}; path=/; max-age=3600; SameSite=Lax`;
                document.cookie = `sb-refresh-token=${session.refresh_token}; path=/; max-age=3600; SameSite=Lax`;
            } else if (typeof document !== 'undefined') {
                document.cookie = `sb-access-token=; path=/; max-age=0`;
                document.cookie = `sb-refresh-token=; path=/; max-age=0`;
            }

            if (newUser) {
                const { data } = await supabase
                    .from('profiles')
                    .select('is_admin')
                    .eq('id', newUser.id)
                    .single();
                newIsAdmin = !!data?.is_admin;
            }

            set({ user: newUser, isAdmin: newIsAdmin, isLoading: false });
        });
    },
}));
