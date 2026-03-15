import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://pcxmyyloyaycadzqtmrc.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBjeG15eWxveWF5Y2FkenF0bXJjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIxMjgwOTUsImV4cCI6MjA4NzcwNDA5NX0.n6VFWvIbDYuZPULoTeQY0ZKFfYZc--YPFZMqDIvnOS4';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testFetch() {
    console.log("Starting test...");
    try {
        const { data, error } = await supabase
            .from('orders')
            .insert([
                {
                    email: "test@test.com",
                    full_name: "Test Name",
                    address: "123 Test St",
                    city: "Testville",
                    state: "TS",
                    postal_code: "12345",
                    phone: "1234567890",
                    subtotal: 100,
                    shipping: 0,
                    total: 100
                }
            ])
            .select()
            .single();

        if (error) {
            console.error("Supabase Error:", error);
        } else {
            console.log("Success! Data:", data);

            // cleanup
            await supabase.from('orders').delete().eq('id', data.id);
            console.log("Cleaned up test row.");
        }
    } catch (err) {
        console.error("Caught Exception:", err);
    }
}

testFetch();
