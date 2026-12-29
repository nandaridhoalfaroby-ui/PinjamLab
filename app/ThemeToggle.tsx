// app/ThemeToggle.tsx - Tombol 3 MODE! + SINKRON HEADER-FOOTER + RINGKAS DI HP!
// URUTAN: Default dulu -> Terang -> Gelap -> balik Default!
// Pertama buka web = Default!

"use client";
import { useEffect, useState } from "react";

type Mode = "default" | "terang" | "gelap";

const MODE_BERIKUTNYA: Record<Mode, Mode> = {
  default: "terang",
  terang: "gelap",
  gelap: "default",
};

const IKON: Record<Mode, string> = {
  default: "🎨",
  terang: "☀",
  gelap: "🌙",
};

const NAMA: Record<Mode, string> = {
  default: "Default",
  terang: "Terang",
  gelap: "Gelap",
};

const bacaMode = (): Mode => {
  // Baca dari <html data-tema> yang udah dipasang script layout.
  // Ini yang bikin label langsung bener, gak kedip Default dulu!
  const dariHtml = document.documentElement.dataset.tema;
  if (dariHtml === "terang" || dariHtml === "gelap") return dariHtml;
  return "default";
};

export default function ThemeToggle() {
  const [mode, setMode] = useState<Mode>("default");

  useEffect(() => {
    setMode(bacaMode());

    // Dengerin tombol ThemeToggle lain (header <-> footer) biar sinkron!
    const saatGanti = () => setMode(bacaMode());
    window.addEventListener("pinjamlab-tema-ganti", saatGanti);
    window.addEventListener("storage", saatGanti);
    return () => {
      window.removeEventListener("pinjamlab-tema-ganti", saatGanti);
      window.removeEventListener("storage", saatGanti);
    };
  }, []);

  const ganti = () => {
    const baru = MODE_BERIKUTNYA[bacaMode()];
    document.documentElement.dataset.tema = baru;
    try { localStorage.setItem("pinjamlab-tema", baru); } catch {}
    setMode(baru);
    // Kabarin tombol satunya lagi!
    window.dispatchEvent(new Event("pinjamlab-tema-ganti"));
  };

  return (
    <button
      onClick={ganti}
      title={`Mode: ${IKON[mode]} ${NAMA[mode]} - Klik untuk ganti ke ${NAMA[MODE_BERIKUTNYA[mode]]}!`}
      aria-label={`Mode ${NAMA[mode]}, klik untuk ganti ke ${NAMA[MODE_BERIKUTNYA[mode]]}`}
      style={{
        background: mode === "default" ? "linear-gradient(90deg,#F59E0B,#EC4899)" : mode === "terang" ? "linear-gradient(90deg,#2563EB,#60A5FA)" : "linear-gradient(90deg,#052E16,#166534)",
        color: "white",
        padding: "10px 16px",
        minHeight: 44,
        borderRadius: 999,
        fontWeight: 900,
        fontSize: 13,
        border: mode === "gelap" ? "1px solid #14532D" : "1px solid rgba(255,255,255,0.4)",
        cursor: "pointer",
        whiteSpace: "nowrap",
        flexShrink: 0,
        boxShadow: "0 8px 22px rgba(0,0,0,0.25)",
        WebkitTapHighlightColor: "transparent",
        touchAction: "manipulation",
      }}
    >
      <style>{`
        @media (max-width: 480px) {
          .tema-teks { display: none; }
        }
      `}</style>
      {IKON[mode]}<span className="tema-teks"> {NAMA[mode]}</span> 🔄
    </button>
  );
}