import { NextResponse } from "next/server";
import { ADMIN_USER, ADMIN_PASS } from "@/lib/sesi";
export async function POST(req: Request) {
  const { username, password } = await req.json();
  if (username?.trim() !== ADMIN_USER || password !== ADMIN_PASS) {
    return NextResponse.json({ sukses: false, galat: "Username / Password salah!" });
  }
  const res = NextResponse.json({ sukses: true, ke: "/admin" });
  res.cookies.set("admin", "1", { httpOnly: false, sameSite: "lax", path: "/", maxAge: 60 * 60 * 12 });
  return res;
}