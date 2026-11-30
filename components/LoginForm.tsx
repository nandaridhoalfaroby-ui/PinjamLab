"use client";
import { useState } from "react";
import Link from "next/link";
export default function LoginForm() {
  const [user, setUser] = useState("admin");
  const [pass, setPass] = useState("pinjamlab2026");
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);
  const [lihat, setLihat] = useState(true);
  const masuk = async () => {
    setLoading(true); setPesan("");
    try {
      const res = await fetch("/api/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: user.trim(), password: pass }) });
      const data = await res.json();
      if (!data.sukses) { setLoading(false); setPesan("❌ " + data.galat); return; }
      setPesan("✅ Login berhasil! Lagi masuk...");
      // 👈 SIMPEN JUGA DI LOCALSTORAGE! Biar admin bisa baca dari browser, bukan cuma cookie!
      localStorage.setItem("admin", "1");
      localStorage.setItem("pinjamlab-admin", "1");
      // 👈 PINDAH 1x DOANG!
      window.location.href = "/admin";
    } catch { setLoading(false); setPesan("❌ API /api/login belum dibikin!"); }
  };
  return (
    <div style={{ maxWidth: 420, margin: "20px auto", display: "grid", gap: 16 }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 48 }}>🔑</div>
        <h1 style={{ color: "white", fontSize: 26, fontWeight: 900, margin: "8px 0" }}>Login Admin</h1>
        <p style={{ color: "#DDD6FE", fontSize: 13, margin: 0 }}>Hanya admin / TU yang boleh masuk!</p>
      </div>
      {pesan && <div style={{ background: pesan.startsWith("✅") ? "#DCFCE7" : "#FEE2E2", color: pesan.startsWith("✅") ? "#166534" : "#991B1B", padding: 12, borderRadius: 12, fontSize: 13, fontWeight: 800, textAlign: "center" }}>{pesan}</div>}
      <div style={{ background: "white", borderRadius: 20, padding: 20, display: "grid", gap: 12 }}>
        <label style={{ fontSize: 12, fontWeight: 800, color: "#4C1D95" }}>👤 USERNAME</label>
        <input value={user} onChange={(e) => setUser(e.target.value)} style={{ padding: "12px 16px", borderRadius: 12, border: "2px solid #E9D5FF", outline: "none", fontSize: 14, color: "#111827" }} />
        <label style={{ fontSize: 12, fontWeight: 800, color: "#4C1D95" }}>🔒 PASSWORD</label>
        <div style={{ position: "relative" }}>
          <input type={lihat ? "text" : "password"} value={pass} onChange={(e) => setPass(e.target.value)} onKeyDown={(e) => e.key === "Enter" && masuk()} style={{ width: "100%", padding: "12px 44px 12px 16px", borderRadius: 12, border: "2px solid #E9D5FF", outline: "none", fontSize: 14, color: "#111827", boxSizing: "border-box" }} />
          <button type="button" onClick={() => setLihat((v) => !v)} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "transparent", border: "none", cursor: "pointer", fontSize: 16 }}>{lihat ? "🙈" : "👁"}</button>
        </div>
        <button onClick={masuk} disabled={loading} style={{ background: loading ? "#9CA3AF" : "linear-gradient(90deg,#7C3AED,#DB2777)", color: "white", padding: "13px", borderRadius: 999, fontWeight: 900, border: "none", cursor: "pointer" }}>{loading ? "⏳ Lagi ngecek..." : "Masuk ke Admin →"}</button>
      </div>
      <Link href="/" style={{ textAlign: "center", color: "white", fontWeight: 800, fontSize: 13, textDecoration: "none" }}>← Balik ke Beranda</Link>
    </div>
  );
}