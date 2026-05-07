import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://dpohejqepiyqpauycvyb.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRwb2hlanFlcGl5cXBhdXljdnliIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUzNjE5MjAsImV4cCI6MjA5MDkzNzkyMH0.TZENlDA9jzqR8rQlVmiV62BmmHLTvB3Dw1TsG5jUGOc';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    autoRefreshToken: true,
    persistSession: false,
    detectSessionInUrl: true,
    storage: window.sessionStorage,
  },
});

export default supabase;
