// lib/supabase.ts
// supabasePublik  = anon key, boleh dipakai buat baca data publik
// supabaseRahasia = secret/service role, HANYA boleh di server!

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

function wajibEnv(nama: string, nilai: string | undefined): string {
  if (!nilai) {
    throw new Error(
      `Environment variable ${nama} belum diisi. Cek .env.local dan Vercel Environment Variables.`
    );
  }
  return nilai;
}

const pilihanClient = {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false,
  },
};

export function supabasePublik(): SupabaseClient {
  const url = wajibEnv(
    "NEXT_PUBLIC_SUPABASE_URL",
    process.env.NEXT_PUBLIC_SUPABASE_URL
  );
  const anonKey = wajibEnv(
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  return createClient(url, anonKey, pilihanClient);
}

export function supabaseRahasia(): SupabaseClient {
  if (typeof window !== "undefined") {
    throw new Error(
      "supabaseRahasia() cuma boleh dipanggil di server, bukan di browser!"
    );
  }

  const url = wajibEnv(
    "SUPABASE_URL atau NEXT_PUBLIC_SUPABASE_URL",
    process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  );

  const secretKey = wajibEnv(
    "SUPABASE_SECRET_KEY atau SUPABASE_SERVICE_ROLE_KEY",
    process.env.SUPABASE_SECRET_KEY ||
      process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  return createClient(url, secretKey, pilihanClient);
}