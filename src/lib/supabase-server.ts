import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';

export async function createServerClient(useCookies = true) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
        console.error("Supabase Error: Missing environment variables NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY");
        // We throw a clear error here so it can be caught in the actions
        throw new Error("Supabase configuration missing");
    }

    let cookieHeaders = "";
    let accessToken: string | undefined;
    let refreshToken: string | undefined;

    if (useCookies) {
        try {
            const cookieStore = await cookies();
            cookieHeaders = cookieStore.toString();
            accessToken = cookieStore.get('sb-access-token')?.value;
            refreshToken = cookieStore.get('sb-refresh-token')?.value;
        } catch (e) {
            console.warn("Supabase Warning: cookies() called in static/limited context. Falling back to public client.");
        }
    }

    const client = createClient(
        supabaseUrl,
        supabaseKey,
        {
            global: {
                headers: useCookies && cookieHeaders ? { Cookie: cookieHeaders } : {},
            },
        }
    );

    if (accessToken && refreshToken) {
        try {
            await client.auth.setSession({
                access_token: accessToken,
                refresh_token: refreshToken
            });
        } catch (e) {
            console.error("Supabase Error: Failed to set session from cookies", e);
        }
    }

    return client;
}
