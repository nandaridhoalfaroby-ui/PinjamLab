// app/api/login/route.ts - Login Admin!
import { NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import { ADMIN_USER, ADMIN_PASS, buatTokenAdmin } from "@/lib/sesi";

// Batas percobaan: maks 5x salah, kunci 5 menit!
// Catatan: ini di memori server, di Vercel bisa ke-reset. Lumayan buat ngerem.
const percobaan = new Map<string, { gagal: number; sampai: number }>();

const samaAman = (a: string, b: string) => {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
};

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "tidak-diketahui";

  const catatan = percobaan.get(ip);
  if (catatan && catatan.gagal >= 5 && Date.now() < catatan.sampai) {
    const menit = Math.ceil((catatan.sampai - Date.now()) / 60000);
    return NextResponse.json(
      { sukses: false, galat: `Kebanyakan salah! Coba lagi ${menit} menit lagi ya!` },
      { status: 429 }
    );
  }

  let username = "";
  let password = "";
  try {
    const isi = await req.json();
    username = String(isi?.username || "");
    password = String(isi?.password || "");
  } catch {
    return NextResponse.json(
      { sukses: false, galat: "Data login tidak valid!" },
      { status: 400 }
    );
  }

  const userCocok = samaAman(username.trim(), ADMIN_USER);
  const passCocok = samaAman(password, ADMIN_PASS);

  if (!userCocok || !passCocok) {
    const gagal = (catatan?.gagal || 0) + 1;
    percobaan.set(ip, { gagal, sampai: Date.now() + 5 * 60 * 1000 });
    return NextResponse.json(
      { sukses: false, galat: "Username / Password salah!" },
      { status: 401 }
    );
  }

  percobaan.delete(ip);
  const res = NextResponse.json({ sukses: true, ke: "/admin" });
  res.cookies.set("admin", buatTokenAdmin(), {
    httpOnly: true, // JavaScript gak bisa baca!
    secure: process.env.NODE_ENV === "production", // di Vercel wajib HTTPS
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return res;
}