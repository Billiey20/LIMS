import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Missing Supabase credentials in frontend .env. Authentication will fail.');
}

export const supabase = createClient(
  supabaseUrl || 'http://localhost:8000',
  supabaseAnonKey || 'dummy_anon_key'
);
