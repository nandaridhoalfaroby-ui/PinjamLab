// app/SubNav.tsx - SUBNAV = NAMA + GAYA SAMA PERSIS KAYAK NAVBAR!
// Di HP: menu duplikat ilang (udah ada Bottom Nav), sisa filter jenis aja!
"use client";
import { Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import NavLink from "./NavLink";

function SubNavIsi() {
  const pathname = usePathname();
  const search = useSearchParams();
  const jenis = (search.get("jenis") || "").toLowerCase();
  const diRuang = pathname === "/ruang";

  if (pathname === "/" || pathname.startsWith("/admin") || pathname.startsWith("/login")) return null;
  if (!["/ruang", "/peminjaman", "/cek", "/pinjam"].some((p) => pathname === p || pathname.startsWith(p + "/"))) return null;

  return (
    <div className={diRuang ? "subnav" : "subnav subnav-bukan-ruang"} style={{ borderTop: "1px solid rgba(255,255,255,0.12)", background: "rgba(0,0,0,0.18)" }}>
      <style>{`
        .subnav-isi::-webkit-scrollbar { display: none; }
        @media (max-width: 768px) {
          /* Di HP menu ini udah ada di Bottom Nav, jangan dobel! */
          .subnav-duplikat { display: none !important; }
          .subnav-bukan-ruang { display: none !important; }
          .subnav-isi { padding: 8px 12px !important; }
        }
      `}</style>
      <div
        className="subnav-isi"
        style={{
          maxWidth: 1180, margin: "0 auto", padding: "8px 18px",
          display: "flex", gap: 7, flexWrap: "nowrap", alignItems: "center",
          boxSizing: "border-box", overflowX: "auto", scrollbarWidth: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        <span className="subnav-duplikat" style={{ fontWeight: 900, color: "white", fontSize: 12, whiteSpace: "nowrap" }}>⚡ Cepat:</span>

        <span className="subnav-duplikat" style={{ display: "contents" }}>
          <NavLink href="/ruang" aktifManual={pathname.startsWith("/ruang") && !jenis}>🏫 Ruang</NavLink>
          <NavLink href="/peminjaman">📅 Jadwal</NavLink>
          <NavLink href="/cek">🔍 Cek Status</NavLink>
          <NavLink href="/pinjam">📝 Pinjam</NavLink>
        </span>

        {diRuang && (
          <>
            <span className="subnav-duplikat" style={{ color: "rgba(255,255,255,0.4)", fontWeight: 900 }}>•</span>
            <span style={{ fontWeight: 900, color: "white", fontSize: 12, whiteSpace: "nowrap", flexShrink: 0 }}>🔎 Filter:</span>
            <NavLink href="/ruang" aktifManual={!jenis}>🏫 Semua</NavLink>
            <NavLink href="/ruang?jenis=lab" aktifManual={jenis === "lab"}>🔬 Lab</NavLink>
            <NavLink href="/ruang?jenis=kelas" aktifManual={jenis === "kelas"}>📚 Kelas</NavLink>
            <NavLink href="/ruang?jenis=aula" aktifManual={jenis === "aula"}>🎤 Aula</NavLink>
          </>
        )}
      </div>
    </div>
  );
}

export default function SubNav() {
  return (<Suspense fallback={null}><SubNavIsi /></Suspense>);
}