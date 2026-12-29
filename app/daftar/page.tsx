// app/daftar/page.tsx - Register PinjamLab - AMAN DI HP!
// Catatan: nama kesimpen di perangkat ini aja (localStorage)!

"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Anggota = { nama: string; kelas: string; waktu?: string };
const bacaAnggota = (): Anggota[] => {
  try {
    const x = JSON.parse(localStorage.getItem("pinjamlab-anggota") || "[]");
    return Array.isArray(x) ? x.filter((a) => a?.nama) : [];
  } catch { return []; }
};

export default function DaftarPage() {
  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [daftar, setDaftar] = useState<Anggota[]>([]);
  const [pesan, setPesan] = useState("");
  const router = useRouter();

  useEffect(() => { setDaftar(bacaAnggota()); }, []);

  const kirim = (e: any) => {
    e.preventDefault();
    const n = nama.trim().replace(/\s+/g, " ");
    const k = kelas.trim().toUpperCase().replace(/\s+/g, " ");
    if (n.length < 3 || n.length > 40) { setPesan("Nama harus 3-40 huruf!"); return; }
    if (!k) { setPesan("Kelas wajib diisi! Ex: XII-RPL 1"); return; }
    const lama = bacaAnggota();
    if (lama.some((a) => a.nama.toLowerCase() === n.toLowerCase())) {
      setPesan(`Nama "${n}" udah terdaftar di perangkat ini! Langsung pilih di dropdown /pinjam aja!`);
      return;
    }
    const baru = [{ nama: n, kelas: k, waktu: new Date().toISOString() }, ...lama].slice(0, 100);
    try { localStorage.setItem("pinjamlab-anggota", JSON.stringify(baru)); }
    catch { setPesan("Gagal nyimpen. Browser lagi mode privat? Coba mode biasa ya!"); return; }
    setDaftar(baru);
    router.push(`/pinjam?nama=${encodeURIComponent(n)}`);
  };

  const hapus = (namaHapus: string) => {
    const baru = bacaAnggota().filter((a) => a.nama !== namaHapus);
    localStorage.setItem("pinjamlab-anggota", JSON.stringify(baru));
    setDaftar(baru);
  };

  // fontSize 16 = iPhone gak auto-zoom!
  const input: any = { width: "100%", minWidth: 0, minHeight: 48, padding: 13, borderRadius: 14, border: "1px solid #7C3AED", background: "#120826", color: "white", outline: "none", boxSizing: "border-box", fontSize: 16 };

  return (
    <div style={{ width: "100%", maxWidth: "100%", overflowX: "hidden" }}>
      <style>{`
        @media (max-width: 900px) { .daftar-wrap { grid-template-columns: minmax(0,1fr) !important; } }
        @media (max-width: 768px) {
          .daftar-hero { padding: 24px 18px !important; border-radius: 24px !important; }
          .daftar-hero-judul { font-size: 28px !important; }
          .daftar-form { padding: 18px !important; }
        }
      `}</style>
      <div className="daftar-hero" style={{ background: "linear-gradient(135deg,#120826,#2E1065,#6D28D9,#DB2777,#F59E0B)", borderRadius: 28, padding: "30px 24px", border: "1px solid rgba(255,255,255,0.25)", boxSizing: "border-box" }}>
        <span style={{ background: "white", color: "#6D28D9", fontSize: 11, fontWeight: 900, padding: "6px 12px", borderRadius: 999, display: "inline-block" }}>✍ REGISTER PINJAMLAB • GRATIS • 10 DETIK!</span>
        <h1 className="daftar-hero-judul" style={{ fontSize: 34, fontWeight: 900, color: "white", margin: "14px 0 0", lineHeight: 1.1 }}>Daftar Dulu,<br /><span style={{ background: "linear-gradient(90deg,#FDE68A,#F472B6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Biar Namamu Muncul!</span></h1>
        <p style={{ color: "#DDD6FE", maxWidth: 600, lineHeight: 1.6 }}>Abis daftar, namamu langsung muncul di dropdown Nama Peminjam di /pinjam di perangkat ini! Gak perlu ketik ulang!</p>
      </div>

      <div className="daftar-wrap" style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 14, marginTop: 16, alignItems: "start" }}>
        <form onSubmit={kirim} className="daftar-form" style={{ background: "linear-gradient(135deg,#1E103A,#2E1065)", border: "1px solid #7C3AED", borderRadius: 24, padding: 24, boxSizing: "border-box", minWidth: 0 }}>
          <b style={{ color: "white", fontSize: 18 }}>✍ Formulir Register</b>
          <label style={{ display: "block", fontWeight: 800, fontSize: 13, margin: "16px 0 6px", color: "white" }}>👤 Nama Lengkap * (3-40 huruf)</label>
          <input value={nama} onChange={(e) => setNama(e.target.value)} placeholder="ex: Rina Amelia" style={input} maxLength={40} autoComplete="name" autoCapitalize="words" enterKeyHint="next" />
          <div style={{ color: "#A78BFA", fontSize: 11, marginTop: 4, textAlign: "right" }}>{nama.trim().length}/40</div>
          <label style={{ display: "block", fontWeight: 800, fontSize: 13, margin: "10px 0 6px", color: "white" }}>🏫 Kelas *</label>
          <input value={kelas} onChange={(e) => setKelas(e.target.value)} placeholder="ex: XII-RPL 1" style={input} maxLength={20} autoCapitalize="characters" enterKeyHint="done" />
          {pesan && <p style={{ color: "#FDE68A", background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.4)", padding: "10px 12px", borderRadius: 12, fontWeight: 700, fontSize: 13, overflowWrap: "anywhere" }}>⚠ {pesan}</p>}
          <button style={{ width: "100%", minHeight: 52, marginTop: 18, background: "linear-gradient(90deg,#F59E0B,#EC4899,#8B5CF6)", color: "white", border: "none", borderRadius: 999, padding: "14px", fontWeight: 900, cursor: "pointer", fontSize: 15, WebkitTapHighlightColor: "transparent" }}>✨ Daftar & Lanjut Pinjam →</button>
          <p style={{ textAlign: "center", color: "#A78BFA", fontSize: 11, marginTop: 10, lineHeight: 1.6 }}>Namamu cuma disimpen di perangkat ini + dipake buat dropdown. Kalau ganti HP, daftar lagi ya!</p>
          <Link href="/pinjam" style={{ display: "block", textAlign: "center", marginTop: 8, padding: 10, color: "white", fontWeight: 800, fontSize: 13 }}>← Balik ke Pinjam</Link>
        </form>

        <div style={{ background: "#1E103A", border: "1px solid #4C1D95", borderRadius: 24, padding: 18, minWidth: 0, boxSizing: "border-box" }}>
          <b style={{ color: "white" }}>👥 Terdaftar di Perangkat Ini ({daftar.length})</b>
          <p style={{ color: "#C4B5FD", fontSize: 12, lineHeight: 1.6 }}>Nama-nama ini yang muncul di dropdown /pinjam! Tap nama buat langsung pinjam.</p>
          <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
            {daftar.length === 0 ? (
              <p style={{ color: "#C4B5FD", fontSize: 13 }}>Belum ada yang daftar di perangkat ini. Jadi yang pertama!</p>
            ) : daftar.slice(0, 20).map((a) => (
              <div key={a.nama.toLowerCase()} style={{ background: "#120826", border: "1px solid #7C3AED", borderRadius: 14, padding: "8px 8px 8px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, minWidth: 0 }}>
                <Link href={`/pinjam?nama=${encodeURIComponent(a.nama)}`} style={{ textDecoration: "none", minWidth: 0, flex: 1, padding: "6px 0" }}>
                  <b style={{ color: "white", overflowWrap: "anywhere" }}>{a.nama}</b>
                  <div style={{ color: "#C4B5FD", fontSize: 11 }}>{a.kelas || "-"} • <span style={{ color: "#FBBF24", fontWeight: 900 }}>Pilih →</span></div>
                </Link>
                <button type="button" onClick={() => hapus(a.nama)} aria-label={`Hapus ${a.nama}`} style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.4)", color: "#FCA5A5", width: 44, height: 44, flexShrink: 0, borderRadius: 12, fontWeight: 900, cursor: "pointer" }}>🗑</button>
              </div>
            ))}
          </div>
          {daftar.length > 20 && <p style={{ color: "#A78BFA", fontSize: 11, marginTop: 10 }}>+{daftar.length - 20} nama lain, semuanya tetep ada di dropdown /pinjam.</p>}
        </div>
      </div>
    </div>
  );
}