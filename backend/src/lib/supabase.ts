import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.warn('Missing Supabase URL or Service Role Key in .env. Falling back to dummy values for compile phase.');
}

// We use the Service Role key in the backend to bypass RLS and perform admin actions.
// If you want requests to respect RLS based on the user's token, you create a scoped client per request.
export const supabaseAdmin = createClient(
  supabaseUrl || 'http://localhost:8000',
  supabaseServiceKey || 'dummy_key',
  { auth: { persistSession: false } }
);

// Helper function to create a client authenticated as the logged-in user
export const createScopedClient = (token: string) => {
  return createClient(
    supabaseUrl || 'http://localhost:8000',
    process.env.SUPABASE_ANON_KEY || 'dummy_anon',
    {
      global: {
        headers: { Authorization: `Bearer ${token}` }
      },
      auth: { persistSession: false }
    }
  );
};
