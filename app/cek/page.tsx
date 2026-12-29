// app/cek/page.tsx - Cek Status - VERSI JUARA 1 DUNIA + AMAN DI HP!
"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type Riwayat = { nomor: string; nama: string; waktu: string };

const namaHari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const namaBulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const labelTanggal = (iso: any) => {
  const d = new Date(String(iso || "").slice(0, 10) + "T00:00:00");
  if (isNaN(d.getTime())) return String(iso || "-");
  return `${namaHari[d.getDay()]}, ${d.getDate()} ${namaBulan[d.getMonth()]} ${d.getFullYear()}`;
};
const normalStatus = (s: any) => {
  const x = String(s || "").toLowerCase().trim();
  if (["disetujui", "approved", "setuju", "diterima", "acc"].includes(x)) return "disetujui";
  if (["ditolak", "rejected", "tolak"].includes(x)) return "ditolak";
  return "menunggu";
};

export default function CekPage() {
  const [nomor, setNomor] = useState("");
  const [nama, setNama] = useState("");
  const [hasil, setHasil] = useState<any>(null);
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);
  const [riwayat, setRiwayat] = useState<Riwayat[]>([]);
  const hasilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const x = JSON.parse(localStorage.getItem("pinjamlab-cek") || "[]");
      if (Array.isArray(x)) setRiwayat(x.filter((r) => r?.nomor && r?.nama));
    } catch {}
    const p = new URLSearchParams(window.location.search);
    // URLSearchParams udah decode sendiri, jangan di-decode lagi!
    if (p.get("nomor")) setNomor(p.get("nomor") || "");
    if (p.get("nama")) setNama(p.get("nama") || "");
  }, []);

  async function cek(nomorC?: string, namaC?: string) {
    // User sering nempel "#16" dari struk, bersihin angkanya aja!
    const n = (nomorC ?? nomor).replace(/[^0-9]/g, "");
    const nm = (namaC ?? nama).trim().replace(/\s+/g, " ");
    if (!n || !nm) {
      setPesan("Isi nomor + nama dulu ya! Dua-duanya wajib!");
      setHasil(null);
      return;
    }
    setNomor(n);
    setPesan("");
    setHasil(null);
    setLoading(true);
    try {
      const res = await fetch(`/api/cek?nomor=${encodeURIComponent(n)}&nama=${encodeURIComponent(nm)}`);
      const d = await res.json().catch(() => ({}));
      if (!res.ok || !d.data) {
        setPesan(d.error || "Tidak ditemukan! Nomor atau namanya beda.");
      } else {
        setHasil({ ...d.data, status: normalStatus(d.data.status) });
        setRiwayat((lama) => {
          const baru = [{ nomor: n, nama: nm, waktu: new Date().toISOString() }, ...lama.filter((r) => !(r.nomor === n && r.nama.toLowerCase() === nm.toLowerCase()))].slice(0, 5);
          try { localStorage.setItem("pinjamlab-cek", JSON.stringify(baru)); } catch {}
          return baru;
        });
        setTimeout(() => hasilRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      }
    } catch {
      setPesan("Gagal cek status! Cek internet kamu!");
    }
    setLoading(false);
  }

  const hapusRiwayat = () => {
    setRiwayat([]);
    try { localStorage.removeItem("pinjamlab-cek"); } catch {}
  };

  // fontSize 16 = iPhone gak auto-zoom!
  const input: any = {
    width: "100%", maxWidth: "100%", minWidth: 0, minHeight: 50,
    padding: 14, borderRadius: 14, border: "1px solid #7C3AED",
    background: "#120826", color: "white", outline: "none", fontSize: 16, boxSizing: "border-box",
  };

  const warnaStatus =
    hasil?.status === "disetujui"
      ? { bg: "#14532D", border: "#22C55E", teks: "#BBF7D0", icon: "✅", judul: "DISETUJUI! Selamat!" }
      : hasil?.status === "ditolak"
      ? { bg: "#7F1D1D", border: "#EF4444", teks: "#FECACA", icon: "❌", judul: "DITOLAK! Maaf ya!" }
      : { bg: "#92400E", border: "#F59E0B", teks: "#FDE68A", icon: "⏳", judul: "MENUNGGU! Sabar ya!" };

  return (
    <div style={{ width: "100%", maxWidth: "100%", overflowX: "hidden" }}>
      <style>{`
        .cek-wrap { display: grid; grid-template-columns: minmax(0,1.1fr) minmax(0,0.9fr); gap: 14px; margin-top: 16px; align-items: start; width: 100%; }
        .cek-wrap > div { min-width: 0; }
        .cek-status { display: grid; grid-template-columns: repeat(auto-fit,minmax(180px,1fr)); gap: 10px; margin-top: 14px; }
        @media (max-width: 900px) { .cek-wrap { grid-template-columns: minmax(0,1fr) !important; } }
        @media (max-width: 768px) {
          .cek-hero { padding: 24px 18px !important; border-radius: 24px !important; }
          .cek-hero-judul { font-size: 29px !important; }
          .cek-hero-tombol a { flex: 1 1 140px; text-align: center; }
          .cek-status { grid-template-columns: minmax(0,1fr) !important; }
          .cek-form { padding: 18px !important; }
        }
      `}</style>

      <div className="cek-hero" style={{ background: "linear-gradient(135deg,#120826,#2E1065,#6D28D9,#DB2777,#F59E0B)", borderRadius: 28, padding: "30px 24px", border: "1px solid rgba(255,255,255,0.25)", boxShadow: "0 20px 60px rgba(109,40,217,0.4)", position: "relative", overflow: "hidden", boxSizing: "border-box" }}>
        <div style={{ position: "absolute", top: -30, right: -20, width: 160, height: 160, background: "radial-gradient(circle,#FBBF24,transparent 70%)", opacity: 0.6, borderRadius: "50%", filter: "blur(10px)" }} />
        <div style={{ position: "relative" }}>
          <span style={{ background: "white", color: "#6D28D9", fontSize: 11, fontWeight: 900, padding: "6px 12px", borderRadius: 999, display: "inline-block" }}>🔍 CEK STATUS • NOMOR + NAMA HARUS COCOK!</span>
          <h1 className="cek-hero-judul" style={{ fontSize: 36, fontWeight: 900, lineHeight: 1.05, margin: "14px 0 0", color: "white" }}>
            Cek Status<br />
            <span style={{ background: "linear-gradient(90deg,#FDE68A,#F472B6,#A78BFA)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Pinjamanmu!</span>
          </h1>
          <p style={{ color: "#DDD6FE", maxWidth: 620, lineHeight: 1.6 }}>
            Masukkan <b style={{ color: "white" }}>nomor peminjaman + nama peminjam</b>! Nomornya dikasih pas kamu selesai pinjam, ada di struk!
          </p>
          <div className="cek-hero-tombol" style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 14 }}>
            <Link href="/pinjam" style={{ background: "linear-gradient(90deg,#F59E0B,#EC4899)", color: "white", padding: "12px 20px", borderRadius: 999, fontWeight: 900, textDecoration: "none", fontSize: 13 }}>📝 Belum Pinjam? Pinjam Dulu →</Link>
            <Link href="/peminjaman" style={{ background: "rgba(0,0,0,0.35)", color: "white", padding: "12px 18px", borderRadius: 999, fontWeight: 800, textDecoration: "none", fontSize: 13, border: "1px solid rgba(255,255,255,0.4)" }}>📅 Lihat Jadwal</Link>
          </div>
        </div>
      </div>

      <div className="cek-status">
        {[
          ["⏳", "MENUNGGU", "Lagi dicek admin! Sabar ya, 1x24 jam!", "linear-gradient(135deg,#F59E0B,#EF4444)"],
          ["✅", "DISETUJUI", "Yeay! Ruang udah jadi milikmu di jam itu!", "linear-gradient(135deg,#10B981,#22D3EE)"],
          ["❌", "DITOLAK", "Maaf! Alasannya keliatan di bawah! Coba pinjam jam lain!", "linear-gradient(135deg,#EF4444,#EC4899)"],
        ].map(([icon, judul, desc, bg]) => (
          <div key={judul} style={{ background: bg, borderRadius: 18, padding: 14, color: "white" }}>
            <div style={{ fontSize: 22 }}>{icon}</div>
            <b style={{ display: "block", marginTop: 6, fontSize: 14 }}>{judul}</b>
            <div style={{ fontSize: 12, opacity: 0.9, lineHeight: 1.5 }}>{desc}</div>
          </div>
        ))}
      </div>

      <div className="cek-wrap">
        <form
          className="cek-form"
          onSubmit={(e) => { e.preventDefault(); cek(); }}
          style={{ background: "linear-gradient(135deg,#1E103A,#2E1065)", border: "1px solid #7C3AED", borderRadius: 24, padding: 24, boxShadow: "0 16px 50px rgba(0,0,0,0.3)", boxSizing: "border-box", overflow: "hidden" }}
        >
          <b style={{ color: "white", fontSize: 18 }}>🔍 Formulir Cek Status</b>
          <p style={{ color: "#C4B5FD", fontSize: 12, margin: "4px 0 0" }}>Isi dua-duanya! Kalau salah satu beda, gak akan muncul!</p>

          <label style={{ fontWeight: 800, fontSize: 13, display: "block", marginTop: 16, color: "white" }}>🔢 Nomor Peminjaman *</label>
          <input value={nomor} onChange={(e) => setNomor(e.target.value)} placeholder="ex: 16" inputMode="numeric" enterKeyHint="next" style={{ ...input, marginTop: 6 }} />
          <p style={{ color: "#A78BFA", fontSize: 11, margin: "6px 0 0" }}>Nomornya ada di struk pas kamu selesai pinjam! Ngetik #16 juga boleh, otomatis dibersihin!</p>

          <label style={{ fontWeight: 800, fontSize: 13, display: "block", marginTop: 16, color: "white" }}>👤 Nama Peminjam *</label>
          <input value={nama} onChange={(e) => setNama(e.target.value)} placeholder="ex: Rina Amelia" autoComplete="name" autoCapitalize="words" enterKeyHint="search" style={{ ...input, marginTop: 6 }} />
          <p style={{ color: "#A78BFA", fontSize: 11, margin: "6px 0 0" }}>Harus sama kayak pas pinjam! Huruf besar / kecil gak ngaruh!</p>

          <button
            type="submit"
            disabled={loading}
            style={{ width: "100%", minHeight: 52, marginTop: 16, background: loading ? "#4C1D95" : "linear-gradient(90deg,#F59E0B,#EC4899,#8B5CF6)", color: "white", border: "none", borderRadius: 999, padding: "14px", fontWeight: 900, cursor: loading ? "wait" : "pointer", fontSize: 15, boxShadow: "0 10px 30px rgba(236,72,153,0.4)", WebkitTapHighlightColor: "transparent" }}
          >
            {loading ? "⏳ Mengecek..." : "🔍 Cek Status Sekarang →"}
          </button>

          {riwayat.length > 0 && (
            <div style={{ marginTop: 14, background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.4)", borderRadius: 14, padding: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <b style={{ color: "white", fontSize: 12 }}>🕘 Terakhir Kamu Cek:</b>
                <button type="button" onClick={hapusRiwayat} style={{ background: "transparent", border: "none", color: "#FCA5A5", fontSize: 11, fontWeight: 800, cursor: "pointer", padding: "8px 4px" }}>Hapus ✕</button>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 8 }}>
                {riwayat.map((r) => (
                  <button key={`${r.nomor}-${r.nama}`} type="button" onClick={() => { setNomor(r.nomor); setNama(r.nama); cek(r.nomor, r.nama); }} style={{ background: "#120826", border: "1px solid #7C3AED", color: "white", padding: "10px 14px", minHeight: 44, borderRadius: 999, fontWeight: 800, fontSize: 12, cursor: "pointer" }}>
                    #{r.nomor} • {r.nama}
                  </button>
                ))}
              </div>
              <p style={{ color: "#C4B5FD", fontSize: 11, margin: "8px 0 0" }}>Klik salah satu buat cek lagi, gak usah ketik ulang!</p>
            </div>
          )}

          {pesan && (
            <div style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.5)", color: "#FCA5A5", padding: "12px 14px", borderRadius: 14, fontWeight: 700, fontSize: 13, marginTop: 14, overflowWrap: "anywhere" }}>
              ⚠ {pesan}
              <div style={{ fontWeight: 400, fontSize: 12, marginTop: 4, color: "#FECACA" }}>Cek lagi: Nomornya bener? Namanya sama kayak pas pinjam?</div>
            </div>
          )}
        </form>

        <div ref={hasilRef} style={{ minWidth: 0, scrollMarginTop: 80 }}>
          {!hasil && !pesan && (
            <div style={{ background: "#1E103A", border: "1px dashed #7C3AED", borderRadius: 24, padding: 24, textAlign: "center" }}>
              <div style={{ fontSize: 40 }}>🔍</div>
              <b style={{ color: "white" }}>Belum Ada Hasil</b>
              <p style={{ color: "#C4B5FD", fontSize: 13, lineHeight: 1.6 }}>Isi nomor + nama, terus klik Cek Status! Hasilnya bakal muncul di sini!</p>
              <Link href="/pinjam" style={{ display: "inline-block", marginTop: 10, background: "linear-gradient(90deg,#F59E0B,#EC4899)", color: "white", padding: "12px 18px", borderRadius: 999, fontWeight: 900, textDecoration: "none", fontSize: 13 }}>📝 Pinjam Dulu →</Link>
            </div>
          )}

          {hasil && (
            <div style={{ background: warnaStatus.bg, border: `1px solid ${warnaStatus.border}`, borderRadius: 24, padding: 20, boxShadow: "0 16px 40px rgba(0,0,0,0.3)", overflowWrap: "anywhere" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <span style={{ fontSize: 28 }}>{warnaStatus.icon}</span>
                <span style={{ background: "white", color: "#120826", fontSize: 11, fontWeight: 900, padding: "5px 10px", borderRadius: 999 }}>NOMOR #{hasil.id}</span>
              </div>
              <b style={{ color: "white", fontSize: 20, display: "block", marginTop: 10 }}>{warnaStatus.judul}</b>
              <p style={{ color: warnaStatus.teks, fontSize: 13, margin: "6px 0 0" }}>
                {hasil.status === "disetujui" && "Yeay! Ruang udah resmi jadi milikmu di jam itu! Datang tepat waktu ya!"}
                {hasil.status === "menunggu" && "Sabar ya! Admin lagi ngecek pengajuanmu! Cek lagi nanti!"}
                {hasil.status === "ditolak" && "Jangan sedih! Coba pinjam jam / tanggal lain yang masih kosong!"}
              </p>
              <div style={{ background: "#120826", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 16, padding: 14, marginTop: 14, fontSize: 13, lineHeight: 1.9, color: "#DDD6FE" }}>
                <div>🏫 <b style={{ color: "white" }}>{hasil.ruang?.nama || hasil.ruang_nama || "Ruang"}</b>{(hasil.ruang?.lokasi || hasil.lokasi) ? ` • 📍 ${hasil.ruang?.lokasi || hasil.lokasi}` : ""}</div>
                <div>👤 Peminjam: <b style={{ color: "white" }}>{hasil.peminjam}</b></div>
                <div>📝 Keperluan: {hasil.keperluan}</div>
                <div>📅 Tanggal: <b style={{ color: "white" }}>{labelTanggal(hasil.tanggal)}</b></div>
                <div>🕐 Jam: <b style={{ color: "white" }}>{String(hasil.mulai).slice(0, 5)} - {String(hasil.selesai).slice(0, 5)}</b></div>
                <div>👥 Jumlah Orang: <b style={{ color: "white" }}>{hasil.jumlah_orang} orang</b></div>
                <div>Status: <b style={{ color: warnaStatus.teks }}>{hasil.status.toUpperCase()}</b></div>
              </div>
              {hasil.status === "ditolak" && (
                <div style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 14, padding: 12, marginTop: 12, color: "white", fontSize: 13, lineHeight: 1.6 }}>
                  <b>📢 Alasan Ditolak:</b><br />{hasil.alasan_tolak || "Belum ada alasan dari admin."}
                </div>
              )}
              <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
                {hasil.status === "ditolak" && (<Link href="/pinjam" style={{ flex: 1, textAlign: "center", background: "white", color: "#7F1D1D", padding: "12px", borderRadius: 999, fontWeight: 900, textDecoration: "none", fontSize: 13 }}>📝 Pinjam Lagi →</Link>)}
                {hasil.status === "disetujui" && (<Link href="/peminjaman" style={{ flex: 1, textAlign: "center", background: "white", color: "#14532D", padding: "12px", borderRadius: 999, fontWeight: 900, textDecoration: "none", fontSize: 13 }}>📅 Lihat Jadwal →</Link>)}
                <Link href="/ruang" style={{ flex: 1, textAlign: "center", background: "rgba(0,0,0,0.3)", color: "white", padding: "12px", borderRadius: 999, fontWeight: 800, textDecoration: "none", fontSize: 13, border: "1px solid rgba(255,255,255,0.4)" }}>🏫 Ruang</Link>
              </div>
            </div>
          )}

          <div style={{ background: "linear-gradient(135deg,#2E1065,#4C1D95)", border: "1px solid #7C3AED", borderRadius: 24, padding: 16, marginTop: 12 }}>
            <b style={{ color: "white" }}>💡 Kenapa Gak Ketemu?</b>
            <ul style={{ color: "#DDD6FE", fontSize: 12, lineHeight: 1.8, paddingLeft: 16, margin: "8px 0 0" }}>
              <li>Nomornya salah ketik? Cek struk pas pinjam!</li>
              <li>Namanya beda? Harus sama kayak pas pinjam!</li>
              <li>Baru aja pinjam? Coba tunggu 5 detik, terus cek lagi!</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}