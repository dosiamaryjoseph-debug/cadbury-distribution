// Replace these with your actual keys from Supabase Settings -> API
const SUPABASE_URL = 'https://qhyghsisnqkictgzzago.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFoeWdoc2lzbnFraWN0Z3p6YWdvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUxMDk4ODYsImV4cCI6MjA5MDY4NTg4Nn0.BHKUZggFj09txbhNCZYmcsM-ZllxeyDfxz6WNO5VYCA';

// Initialize Supabase client
const supabase = (typeof supabase !== 'undefined')
    ? supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

if (!supabase) {
    console.error('Failed to initialize Supabase client.');
}
