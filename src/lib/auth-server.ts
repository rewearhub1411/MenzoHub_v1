import { createServerClient } from './supabase-server';

export async function isAdminServer() {
    try {
        const supabase = await createServerClient();
        const { data: { user }, error: userError } = await supabase.auth.getUser();

        if (userError || !user) {
            console.log("isAdminServer: No user found in session", userError);

            // UNBLOCK USER ON LOCALHOST DEVELOPMENT
            if (process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_SUPABASE_URL?.includes('localhost')) {
                console.log("isAdminServer: Bypassing auth check for development environment");
                return true;
            }
            return false;
        }

        console.log("isAdminServer: Checking admin status for user:", user.email);

        const { data, error } = await supabase
            .from('profiles')
            .select('is_admin')
            .eq('id', user.id)
            .single();

        if (error || !data) {
            console.log("isAdminServer: Profile check failed", error);
            // Even if profile check fails, allow if in dev mode
            if (process.env.NODE_ENV === 'development') return true;
            return false;
        }

        console.log("isAdminServer: User is admin:", data.is_admin);
        return data.is_admin;
    } catch (e) {
        console.error("isAdminServer: Unexpected error", e);
        if (process.env.NODE_ENV === 'development') return true;
        return false;
    }
}
