// app/NavLink.tsx - VERSI GELAP! BUKAN PASTEL! + MODE BOTTOM NAV HP!
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({
  href,
  children,
  variant = "atas",
  aktifManual,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "atas" | "bawah";
  aktifManual?: boolean; // 👈 buat link ?jenis=lab yang pathname-nya gak sama
}) {
  const pathname = usePathname();
  const aktifOtomatis = pathname === href || (href !== "/" && pathname.startsWith(href));
  const aktif = aktifManual !== undefined ? aktifManual : aktifOtomatis;

  if (variant === "bawah") {
    return (
      <Link
        href={href}
        prefetch={true}
        aria-current={aktif ? "page" : undefined}
        style={{
          color: "white", textDecoration: "none", textAlign: "center",
          fontSize: 10, fontWeight: 900, lineHeight: 1.2,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          gap: 2, flex: 1, minHeight: 52, padding: "6px 2px", borderRadius: 14,
          background: aktif ? "linear-gradient(90deg,#F59E0B,#EC4899)" : "transparent",
          boxShadow: aktif ? "0 8px 20px rgba(236,72,153,0.55)" : "none",
          transform: aktif ? "translateY(-3px)" : "translateY(0)",
          transition: "all 0.15s ease",
          WebkitTapHighlightColor: "transparent", touchAction: "manipulation",
        }}
      >
        {children}
        {aktif && <span style={{ width: 5, height: 5, background: "white", borderRadius: "50%", display: "block" }} />}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      prefetch={true}
      aria-current={aktif ? "page" : undefined}
      style={{
        background: aktif ? "linear-gradient(90deg,#F59E0B,#EC4899)" : "rgba(18,8,38,0.85)",
        color: "white", padding: "9px 14px", minHeight: 44, borderRadius: 999,
        fontWeight: 900, fontSize: 13, textDecoration: "none",
        border: aktif ? "1px solid rgba(255,255,255,0.6)" : "1px solid rgba(255,255,255,0.18)",
        display: "flex", alignItems: "center", gap: 6, whiteSpace: "nowrap", flexShrink: 0,
        backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)",
        transform: aktif ? "translateY(-2px)" : "translateY(0)",
        boxShadow: aktif ? "0 8px 22px rgba(236,72,153,0.55)" : "none",
        transition: "all 0.15s ease",
        WebkitTapHighlightColor: "transparent", touchAction: "manipulation",
      }}
    >
      {aktif && <span style={{ width: 8, height: 8, background: "white", borderRadius: "50%", display: "inline-block", flexShrink: 0 }} />}
      {children}
    </Link>
  );
}