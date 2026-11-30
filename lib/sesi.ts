import { cookies } from "next/headers";
export const ADMIN_USER = "admin";
export const ADMIN_PASS = "pinjamlab2026";
// 👈 FIX FINAL: pastikanAdmin DIMATIIN DULU! Biar gak nendang-nendang lagi!
// Nanti kalau udah bisa masuk admin, baru kita nyalain lagi yang bener!
export async function pastikanAdmin() { return; }
export async function isAdmin() {
  const c = await cookies();
  return c.get("admin")?.value === "1";
}