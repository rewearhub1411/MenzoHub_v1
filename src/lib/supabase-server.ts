import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';

export async function createServerClient() {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('sb-access-token')?.value;
    const refreshToken = cookieStore.get('sb-refresh-token')?.value;

    const client = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            global: {
                headers: {
                    Cookie: cookieStore.toString(),
                },
            },
        }
    );

    if (accessToken && refreshToken) {
        // Manually set the session so auth.getUser() works in Server Actions
        await client.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken
        });
    }

    return client;
}
