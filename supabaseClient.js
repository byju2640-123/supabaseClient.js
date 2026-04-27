import { createClient } from '@supabase/supabase-js';

// Replace these with your Supabase project credentials
// Supabase URL: https://<your-project-ref>.supabase.co
// Anon Key: your-anon-key-from-project-settings
const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
