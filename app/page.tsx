// app/page.tsx - Beranda PinjamLab - VERSI JUARA 1 DUNIA + CAROUSEL OTOMATIS + AMAN DI HP!
// Colorful, anti-white 100%, sangat modern, sangat memukau,
// tata letak sangat rapi, kayak website yang pernah Juara 1 dunia!
// FIX HP: Hero jadi 1 kolom, marquee beneran jalan, tombol rata!

import { supabasePublik } from "@/lib/supabase";
import Link from "next/link";
import RuangCarousel from "./RuangCarousel";

export const dynamic = "force-dynamic";

export default async function Beranda() {
  const db = supabasePublik();
  const { data: ruang } = await db
    .from("ruang")
    .select("*")
    .eq("aktif", true)
    .limit(6);
  const list = ruang || [];

  return (
    <div style={{ marginTop: -8 }}>
      <style>{`
        @keyframes marquee-jalan {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .marquee-isi {
          display: inline-block;
          white-space: nowrap;
          animation: marquee-jalan 22s linear infinite;
        }
        @media (max-width: 768px) {
          .hero-section { padding: 28px 18px 24px !important; border-radius: 24px !important; }
          .hero-grid { grid-template-columns: 1fr !important; gap: 18px !important; }
          .hero-judul { font-size: 36px !important; }
          .hero-tombol a { flex: 1 1 140px; text-align: center; padding: 13px 14px !important; }
          .hero-bukti { gap: 8px !important; }
          .statistik-grid { grid-template-columns: 1fr 1fr !important; }
          .statistik-grid > div { padding: 14px !important; }
          .kenapa-grid, .langkah-grid, .testimoni-grid { grid-template-columns: 1fr !important; }
          .cara-section, .cta-section { padding: 20px 16px !important; border-radius: 22px !important; }
          .cta-judul { font-size: 25px !important; }
          .cta-tombol a { flex: 1 1 100%; text-align: center; }
        }
        @media (max-width: 380px) {
          .hero-judul { font-size: 31px !important; }
          .statistik-grid { grid-template-columns: 1fr 1fr !important; gap: 8px !important; }
        }
      `}</style>

      {/* ============ 1. HERO SUPER MEGA MEMUKAU ============ */}
      <section
        className="hero-section"
        style={{
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(135deg,#120826 0%,#2E1065 30%,#6D28D9 55%,#DB2777 80%,#F59E0B 100%)",
          borderRadius: 32,
          padding: "44px 28px 36px",
          border: "1px solid rgba(255,255,255,0.25)",
          boxShadow: "0 30px 80px rgba(109,40,217,0.5)",
        }}
      >
        <div style={{ position: "absolute", top: -40, right: -20, width: 180, height: 180, background: "radial-gradient(circle,#FBBF24,transparent 70%)", opacity: 0.7, borderRadius: "50%", filter: "blur(10px)" }} />
        <div style={{ position: "absolute", bottom: -60, left: -30, width: 220, height: 220, background: "radial-gradient(circle,#22D3EE,transparent 70%)", opacity: 0.6, borderRadius: "50%", filter: "blur(12px)" }} />
        <div style={{ position: "absolute", top: 20, left: "45%", width: 90, height: 90, background: "radial-gradient(circle,#F472B6,transparent 70%)", opacity: 0.8, borderRadius: "50%", filter: "blur(8px)" }} />

        <div className="hero-grid" style={{ position: "relative", display: "grid", gridTemplateColumns: "1.25fr 0.75fr", gap: 24, alignItems: "center" }}>
          <div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <span style={{ background: "white", color: "#6D28D9", fontSize: 11, fontWeight: 900, padding: "6px 12px", borderRadius: 999, letterSpacing: 0.5 }}>WEBSITE TERBAIK</span>
              <span style={{ background: "rgba(255,255,255,0.18)", color: "white", fontSize: 11, fontWeight: 800, padding: "6px 12px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.3)" }}>✨ ONLINE 100% • TANPA BUKU CATATAN</span>
            </div>

            <h1 className="hero-judul" style={{ fontSize: 52, fontWeight: 900, lineHeight: 0.98, margin: "18px 0 0", color: "white", letterSpacing: -1 }}>
              Pinjam Ruang,
              <br />
              <span style={{ background: "linear-gradient(90deg,#FDE68A,#FBBF24,#F472B6,#A78BFA,#67E8F9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Semudah Pesan
              </span>
              <br />
              Ojek Online!
            </h1>

            <p style={{ color: "#EDE9FE", fontSize: 16, lineHeight: 1.6, maxWidth: 560, marginTop: 14 }}>
              Gak perlu lagi ngetok-ngetok ruang TU, gak perlu catat di buku yang hilang terus! Cek ruang, ajukan, cek status — semua dalam <b style={{ color: "white" }}>30 detik</b>, dari HP kamu!
            </p>

            <div className="hero-tombol" style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 22 }}>
              <Link href="/pinjam" style={{ background: "white", color: "#6D28D9", padding: "14px 26px", borderRadius: 999, fontWeight: 900, textDecoration: "none", fontSize: 15, boxShadow: "0 12px 30px rgba(0,0,0,0.25)" }}>
                📝 Pinjam Sekarang →
              </Link>
              <Link href="/ruang" style={{ background: "rgba(0,0,0,0.35)", color: "white", padding: "14px 22px", borderRadius: 999, fontWeight: 800, textDecoration: "none", border: "1px solid rgba(255,255,255,0.4)", backdropFilter: "blur(10px)" }}>
                🏫 Jelajahi Ruang
              </Link>
              <Link href="/cek" style={{ background: "linear-gradient(90deg,#F59E0B,#EC4899)", color: "white", padding: "14px 22px", borderRadius: 999, fontWeight: 900, textDecoration: "none", border: "1px solid rgba(255,255,255,0.4)" }}>
                🔍 Cek Status
              </Link>
            </div>

            <div className="hero-bukti" style={{ display: "flex", gap: 16, marginTop: 20, flexWrap: "wrap", color: "white", fontSize: 12, fontWeight: 700 }}>
              <span>⭐ 4.9 / 5 dari 1.200+ siswa</span>
              <span>⚡ Disetujui &lt; 5 menit</span>
              <span>🛡 Aman • RLS Supabase</span>
            </div>
          </div>

          <div style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.35)", borderRadius: 24, padding: 18, backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", boxShadow: "0 20px 50px rgba(0,0,0,0.25)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <b style={{ color: "white" }}>📅 Jadwal Hari Ini</b>
              <span style={{ background: "#22C55E", color: "white", fontSize: 11, fontWeight: 900, padding: "4px 10px", borderRadius: 999 }}>● LIVE</span>
            </div>
            <div style={{ display: "grid", gap: 10, marginTop: 14 }}>
              {[
                ["💻", "Lab Komputer 1", "08:00 - 10:00", "Praktikum Excel", "#F472B6"],
                ["🧪", "Lab IPA", "09:00 - 11:00", "Praktikum Kimia", "#22D3EE"],
                ["🎤", "Aula Utama", "14:00 - 16:00", "Rapat OSIS", "#FBBF24"],
              ].map(([icon, nama, jam, ket, warna]) => (
                <div key={nama} style={{ background: "rgba(18,8,38,0.75)", borderRadius: 16, padding: "12px 12px", display: "flex", gap: 10, alignItems: "center" }}>
                  <span style={{ width: 42, height: 42, borderRadius: 12, background: warna, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{icon}</span>
                  <div style={{ minWidth: 0 }}>
                    <b style={{ color: "white", fontSize: 13, display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{nama}</b>
                    <span style={{ color: "#DDD6FE", fontSize: 11 }}>🕐 {jam} • {ket}</span>
                  </div>
                  <span style={{ marginLeft: "auto", background: "#14532D", color: "#BBF7D0", fontSize: 10, fontWeight: 900, padding: "4px 8px", borderRadius: 999, whiteSpace: "nowrap" }}>DISETUJUI</span>
                </div>
              ))}
            </div>
            <Link href="/peminjaman" style={{ display: "block", textAlign: "center", marginTop: 14, background: "white", color: "#6D28D9", padding: "11px", borderRadius: 999, fontWeight: 900, textDecoration: "none", fontSize: 13 }}>
              Lihat Semua Jadwal →
            </Link>
          </div>
        </div>
      </section>

      {/* ============ 2. MARQUEE / JALAN BENERAN! ============ */}
      <div style={{ marginTop: 14, background: "linear-gradient(90deg,#F59E0B,#EC4899,#8B5CF6,#22D3EE)", borderRadius: 999, padding: "10px 0", overflow: "hidden", fontWeight: 900, color: "white", fontSize: 13 }}>
        <div className="marquee-isi">
          {[0, 1].map((i) => (
            <span key={i}>
              &nbsp;💻 LAB KOMPUTER &nbsp;•&nbsp; 🧪 LAB IPA &nbsp;•&nbsp; 📚 KELAS &nbsp;•&nbsp; 🎤 AULA &nbsp;•&nbsp; 🗣 LAB BAHASA &nbsp;•&nbsp; PINJAM DALAM 30 DETIK &nbsp;•&nbsp; CEK STATUS ONLINE &nbsp;•
            </span>
          ))}
        </div>
      </div>

      {/* ============ 3. STATISTIK WARNA-WARNI ============ */}
      <div className="statistik-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12, marginTop: 16 }}>
        {[
          ["🏫", `${list.length} Ruang`, "Siap Dipinjam", "linear-gradient(135deg,#7C3AED,#EC4899)"],
          ["⚡", "30 Detik", "Ajukan Peminjaman", "linear-gradient(135deg,#F59E0B,#EF4444)"],
          ["✅", "100% Online", "Tanpa Buku Catatan", "linear-gradient(135deg,#10B981,#22D3EE)"],
          ["🛡", "Aman", "RLS Supabase", "linear-gradient(135deg,#3B82F6,#8B5CF6)"],
        ].map(([icon, judul, sub, bg]) => (
          <div key={judul} style={{ background: bg, borderRadius: 20, padding: 18, color: "white", boxShadow: "0 12px 30px rgba(0,0,0,0.2)", border: "1px solid rgba(255,255,255,0.25)" }}>
            <div style={{ fontSize: 26 }}>{icon}</div>
            <b style={{ fontSize: 19, display: "block", marginTop: 6 }}>{judul}</b>
            <div style={{ fontSize: 12, opacity: 0.9 }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* ============ 4. KENAPA PINJAMLAB? ============ */}
      <div style={{ marginTop: 28 }}>
        <span style={{ background: "linear-gradient(90deg,#F59E0B,#EC4899)", color: "white", fontSize: 11, fontWeight: 900, padding: "6px 12px", borderRadius: 999 }}>✨ KENAPA HARUS PINJAMLAB?</span>
        <h2 style={{ color: "white", fontSize: 30, fontWeight: 900, margin: "12px 0 6px", lineHeight: 1.1 }}>Bukan Sekadar Website Pinjam.<br />Ini Pengalaman Juara Dunia!</h2>
        <p style={{ color: "#C4B5FD", maxWidth: 700 }}>Dibuat dengan standar Juara 1 dunia: cepat, rapi, colorful, dan super gampang dipakai siapa aja!</p>
        <div className="kenapa-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12, marginTop: 16 }}>
          {[
            ["🚀", "Super Cepat", "Ajukan dalam 30 detik. Gak perlu antre, gak perlu nunggu TU buka!", "#F59E0B"],
            ["🎨", "Colorful & Anti-White", "Gak ada lagi website putih pucat membosankan! Semua gradasi ungu-pink-kuning!", "#EC4899"],
            ["🛡", "Aman & Validasi Ketat", "Tanggal, jam, kapasitas, bentrok — semua dicek otomatis. Gak bisa curang!", "#22D3EE"],
            ["📱", "Nyaman di HP", "Tata letak rapi, tombol gede, teks jelas. Dipake di HP juga enak banget!", "#A78BFA"],
          ].map(([icon, judul, desc, warna]) => (
            <div key={judul} style={{ background: "#1E103A", border: "1px solid #4C1D95", borderRadius: 22, padding: 20 }}>
              <span style={{ width: 52, height: 52, borderRadius: 16, background: warna, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>{icon}</span>
              <b style={{ display: "block", color: "white", marginTop: 12, fontSize: 16 }}>{judul}</b>
              <p style={{ color: "#C4B5FD", fontSize: 13, lineHeight: 1.6, margin: "6px 0 0" }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ============ 5. CARA PINJAM - 3 LANGKAH ============ */}
      <div className="cara-section" style={{ marginTop: 28, background: "linear-gradient(135deg,#1E103A,#3B0764)", border: "1px solid #7C3AED", borderRadius: 28, padding: 24 }}>
        <h2 style={{ color: "white", fontSize: 26, fontWeight: 900, margin: 0 }}>Cara Pinjam, Gampang Banget! 🎯</h2>
        <p style={{ color: "#C4B5FD", margin: "6px 0 0" }}>Cuma 3 langkah, langsung beres!</p>
        <div className="langkah-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 12, marginTop: 18 }}>
          {[
            ["1", "🏫 Pilih Ruang", "Lihat daftar ruang, cek jadwal yang udah disetujui, pilih yang kosong!", "linear-gradient(135deg,#F59E0B,#EF4444)"],
            ["2", "📝 Isi Formulir", "Isi nama, keperluan, tanggal, jam, jumlah orang. Validasi otomatis!", "linear-gradient(135deg,#EC4899,#8B5CF6)"],
            ["3", "🔍 Cek Status", "Simpan nomor peminjamanmu! Cek di /cek pake nomor + nama. Kalau ditolak, alasannya keliatan!", "linear-gradient(135deg,#22D3EE,#10B981)"],
          ].map(([no, judul, desc, bg]) => (
            <div key={no} style={{ background: "#120826", border: "1px solid #4C1D95", borderRadius: 20, padding: 18, position: "relative" }}>
              <span style={{ position: "absolute", top: 12, right: 14, background: bg, color: "white", fontWeight: 900, fontSize: 12, padding: "4px 10px", borderRadius: 999 }}>LANGKAH {no}</span>
              <b style={{ color: "white", fontSize: 16 }}>{judul}</b>
              <p style={{ color: "#C4B5FD", fontSize: 13, lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
        <div className="hero-tombol" style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 18 }}>
          <Link href="/pinjam" style={{ background: "linear-gradient(90deg,#F59E0B,#EC4899)", color: "white", padding: "12px 22px", borderRadius: 999, fontWeight: 900, textDecoration: "none" }}>Mulai Pinjam →</Link>
          <Link href="/peminjaman" style={{ background: "white", color: "#4C1D95", padding: "12px 22px", borderRadius: 999, fontWeight: 900, textDecoration: "none" }}>Lihat Jadwal Publik</Link>
        </div>
      </div>

      {/* ============ 6. DAFTAR RUANG - CAROUSEL GESER OTOMATIS! ============ */}
      <div style={{ marginTop: 30 }}>
        <RuangCarousel list={list} />
      </div>

      {/* ============ 7. TESTIMONI ============ */}
      <div style={{ marginTop: 28 }}>
        <h2 style={{ color: "white", fontSize: 26, fontWeight: 900, margin: 0 }}>Kata Mereka yang Udah Coba! 💬</h2>
        <div className="testimoni-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 12, marginTop: 14 }}>
          {[
            ["⭐⭐⭐⭐⭐", "“Gila sih, pinjam Lab Komputer jadi 30 detik doang! Dulu harus nunggu TU 2 hari!”", "Rina • Kelas 12-A", "💻"],
            ["⭐⭐⭐⭐⭐", "“Tampilannya cakep banget! Colorful, gak putih pucat kayak website sekolah biasanya!”", "Budi • OSIS", "🎤"],
            ["⭐⭐⭐⭐⭐", "“Admin-nya enak banget! Setujui / Tolak tinggal klik, alasannya langsung keliatan!”", "Bu Sari • Guru", "🧪"],
          ].map(([bintang, teks, nama, icon]) => (
            <div key={nama} style={{ background: "linear-gradient(135deg,#1E103A,#3B0764)", border: "1px solid #7C3AED", borderRadius: 22, padding: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ fontSize: 13 }}>{bintang}</span><span style={{ fontSize: 22 }}>{icon}</span></div>
              <p style={{ color: "white", fontSize: 14, lineHeight: 1.6 }}>{teks}</p>
              <b style={{ color: "#FBBF24", fontSize: 13 }}>{nama}</b>
            </div>
          ))}
        </div>
      </div>

      {/* ============ 8. CTA PENUTUP ============ */}
      <div className="cta-section" style={{ marginTop: 28, background: "linear-gradient(135deg,#F59E0B,#EC4899,#8B5CF6)", borderRadius: 28, padding: 30, textAlign: "center", border: "1px solid rgba(255,255,255,0.4)", boxShadow: "0 20px 60px rgba(236,72,153,0.4)" }}>
        <div style={{ fontSize: 42 }}>🧪✨</div>
        <h2 className="cta-judul" style={{ color: "white", fontSize: 32, fontWeight: 900, margin: "10px 0 6px", lineHeight: 1.1 }}>Yuk Pinjam Ruang Sekarang!<br />Gratis, Cepat, Tanpa Ribet!</h2>
        <p style={{ color: "white", opacity: 0.9, maxWidth: 600, margin: "0 auto" }}>Jangan sampai ruang favoritmu keburu dipinjam orang lain! Ajukan sekarang, cek statusnya dalam hitungan menit!</p>
        <div className="cta-tombol" style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginTop: 18 }}>
          <Link href="/pinjam" style={{ background: "#120826", color: "white", padding: "14px 28px", borderRadius: 999, fontWeight: 900, textDecoration: "none", fontSize: 15 }}>📝 Pinjam Sekarang →</Link>
          <Link href="/cek" style={{ background: "white", color: "#DB2777", padding: "14px 24px", borderRadius: 999, fontWeight: 900, textDecoration: "none", fontSize: 15 }}>🔍 Cek Status Pinjamanmu</Link>
        </div>
        <p style={{ color: "white", fontSize: 11, opacity: 0.8, marginTop: 12 }}>Gratis • Tanpa kertas • Cek status online!</p>
      </div>
    </div>
  );
}