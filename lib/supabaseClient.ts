// Supabase Client Integration
// BioSphere supports live Supabase PostgreSQL + Auth out-of-the-box,
// and gracefully falls back to local persistent storage if credentials are not configured.

export const isSupabaseConfigured = (): boolean => {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
};

export interface SupabaseConfig {
  url: string | null;
  anonKey: string | null;
  isReady: boolean;
}

export const getSupabaseConfig = (): SupabaseConfig => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || null;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || null;
  return {
    url,
    anonKey,
    isReady: Boolean(url && anonKey),
  };
};
