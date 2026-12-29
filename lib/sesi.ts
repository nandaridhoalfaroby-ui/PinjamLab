// lib/sesi.ts - Sesi Admin PinjamLab
// Password JANGAN ditulis di sini! Taruh di Environment Variables!
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHmac, timingSafeEqual } from "crypto";

export const ADMIN_USER = process.env.ADMIN_USER || "";
export const ADMIN_PASS = process.env.ADMIN_PASS || "";

// Kunci buat tanda tangan cookie. Wajib diisi di env!
const KUNCI = process.env.SESSION_SECRET || "";

const tandaTangan = (isi: string) =>
  createHmac("sha256", KUNCI).update(isi).digest("hex");

export function buatTokenAdmin() {
  const kedaluwarsa = Date.now() + 12 * 60 * 60 * 1000; // 12 jam
  const isi = `admin.${kedaluwarsa}`;
  return `${isi}.${tandaTangan(isi)}`;
}

export function cekTokenAdmin(token?: string | null) {
  if (!token || !KUNCI) return false;
  const bagian = token.split(".");
  if (bagian.length !== 3) return false;
  const [peran, kedaluwarsa, tanda] = bagian;
  if (peran !== "admin") return false;
  if (!Number(kedaluwarsa) || Date.now() > Number(kedaluwarsa)) return false;
  const harusnya = tandaTangan(`${peran}.${kedaluwarsa}`);
  const a = Buffer.from(tanda);
  const b = Buffer.from(harusnya);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function isAdmin() {
  const c = await cookies();
  return cekTokenAdmin(c.get("admin")?.value);
}

// Dipanggil di atas halaman /admin. Belum login = ditendang ke /login!
export async function pastikanAdmin() {
  if (!(await isAdmin())) {
    redirect("/login?next=/admin");
  }
}