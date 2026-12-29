// app/api/cek/route.ts - Nomor + Nama harus cocok!
import { supabaseRahasia } from "@/lib/supabase";
import { NextResponse } from "next/server";

const rapikanNama = (s: string) => s.trim().replace(/\s+/g, " ").toLowerCase();

// Pesan errornya DISAMAIN! Biar gak bisa nebak nomor mana yang ada!
const tidakKetemu = () =>
  NextResponse.json(
    { error: "Tidak ditemukan! Nomor atau namanya beda, cek lagi ya!" },
    { status: 404, headers: { "Cache-Control": "no-store" } }
  );

export async function GET(req: Request) {
  const url = new URL(req.url);
  const nomorMentah = (url.searchParams.get("nomor") || "").replace(/[^0-9]/g, "");
  const nama = rapikanNama(url.searchParams.get("nama") || "");

  const nomor = Number(nomorMentah);
  if (!nomorMentah || !Number.isInteger(nomor) || nomor <= 0 || !nama) {
    return tidakKetemu();
  }

  const { data, error } = await supabaseRahasia()
    .from("peminjaman")
    // Cuma kolom yang ditampilin di /cek! Jangan select("*")!
    .select(
      "id, peminjam, keperluan, tanggal, mulai, selesai, jumlah_orang, status, alasan_tolak, ruang:ruang_id (nama, lokasi)"
    )
    .eq("id", nomor)
    .maybeSingle();

  if (error) {
    console.error("API cek gagal:", error.message);
    return NextResponse.json(
      { error: "Server lagi bermasalah, coba lagi sebentar ya!" },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (!data) return tidakKetemu();
  if (rapikanNama(String(data.peminjam || "")) !== nama) return tidakKetemu();

  return NextResponse.json(
    { data },
    { headers: { "Cache-Control": "no-store" } }
  );
}