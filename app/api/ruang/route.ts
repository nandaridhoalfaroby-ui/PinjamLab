// app/api/ruang/route.ts - Daftar ruang aktif!
import { supabasePublik } from "@/lib/supabase";
import { NextResponse } from "next/server";

export async function GET() {
  const { data, error } = await supabasePublik()
    .from("ruang")
    .select("*")
    .eq("aktif", true)
    .order("jenis", { ascending: true })
    .order("nama", { ascending: true });

  if (error) {
    console.error("API ruang error:", error.message);
    return NextResponse.json(
      { ruang: [], error: "Gagal memuat daftar ruang, coba lagi ya!" },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }

  return NextResponse.json(
    { ruang: data || [], total: (data || []).length },
    {
      headers: {
        // Ruang jarang berubah: simpan 60 detik di CDN Vercel,
        // abis itu tetap boleh pakai yang lama sambil ambil baru di belakang.
        // Hasilnya halaman jauh lebih cepet di HP!
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    }
  );
}