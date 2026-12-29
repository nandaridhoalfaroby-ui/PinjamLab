// app/api/peminjaman/route.ts - Jadwal + dropdown nama ngambil dari sini!
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

function supabase() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

const kepala = { "Cache-Control": "no-store" };

export async function GET() {
  try {
    const sb = supabase();

    // Ambil yang TERBARU dulu (desc) + dibatasi 500,
    // biar yang kepotong itu data lama, bukan data baru!
    const { data, error } = await sb
      .from("peminjaman")
      .select(
        "id, peminjam, keperluan, tanggal, mulai, selesai, jumlah_orang, status, alasan_tolak, ruang:ruang_id (nama, lokasi)"
      )
      .order("tanggal", { ascending: false })
      .order("mulai", { ascending: false })
      .limit(500);

    let baris: any[] = data || [];

    if (error) {
      console.error("API peminjaman error:", error.message);
      // Cadangan tanpa join, kalau relasi ruang lagi bermasalah
      const { data: data2, error: err2 } = await sb
        .from("peminjaman")
        .select(
          "id, peminjam, keperluan, tanggal, mulai, selesai, jumlah_orang, status, alasan_tolak, ruang_id"
        )
        .order("tanggal", { ascending: false })
        .limit(500);
      if (err2) {
        console.error("API peminjaman cadangan error:", err2.message);
        return NextResponse.json(
          { peminjaman: [], total: 0, error: "Gagal memuat jadwal, coba lagi ya!" },
          { status: 500, headers: kepala }
        );
      }
      baris = data2 || [];
    }

    const bersih = baris
      .map((p: any) => ({
        ...p,
        ruang:
          p.ruang ||
          (p.ruang_nama
            ? { nama: p.ruang_nama, lokasi: p.lokasi || p.ruang_lokasi || "-" }
            : null),
      }))
      // Balikin urutannya jadi yang paling dekat di atas
      .sort((a, b) =>
        `${a.tanggal} ${a.mulai}`.localeCompare(`${b.tanggal} ${b.mulai}`)
      );

    return NextResponse.json(
      { peminjaman: bersih, total: bersih.length },
      { headers: kepala }
    );
  } catch (e: any) {
    console.error("API peminjaman gagal:", e?.message || e);
    return NextResponse.json(
      { peminjaman: [], total: 0, error: "Gagal memuat jadwal, coba lagi ya!" },
      { status: 500, headers: kepala }
    );
  }
}