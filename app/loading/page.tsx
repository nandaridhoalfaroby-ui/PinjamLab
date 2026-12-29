// app/loading.tsx - Loading INSTAN pas pindah halaman! JUARA 1 DUNIA!
// Gelap + gradasi, nyambung sama hero tiap halaman. Gak kedip putih lagi!

export default function Loading() {
  const balok = (lebar: string, tinggi: number, warna: string): React.CSSProperties => ({
    width: lebar,
    height: tinggi,
    background: warna,
    borderRadius: 999,
  });

  return (
    <div aria-busy="true" aria-label="Memuat halaman" style={{ width: "100%", maxWidth: "100%", overflowX: "hidden" }}>
      <style>{`
        @keyframes pinjam-denyut {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.45; }
        }
        .skeleton-denyut { animation: pinjam-denyut 1.2s ease-in-out infinite; }
        .skeleton-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-top: 16px; }
        @media (max-width: 480px) {
          .skeleton-grid { grid-template-columns: minmax(0, 1fr) !important; }
          .skeleton-hero { padding: 24px 18px !important; border-radius: 24px !important; }
        }
        @media (prefers-reduced-motion: reduce) {
          .skeleton-denyut { animation: none; }
        }
      `}</style>

      {/* HERO SKELETON - Sama persis kayak hero asli! */}
      <div
        className="skeleton-hero"
        style={{
          background: "linear-gradient(135deg,#120826,#2E1065,#6D28D9,#DB2777,#F59E0B)",
          borderRadius: 28,
          padding: "30px 24px",
          border: "1px solid rgba(255,255,255,0.25)",
          boxShadow: "0 20px 60px rgba(109,40,217,0.4)",
          boxSizing: "border-box",
        }}
      >
        <span style={{ background: "white", color: "#6D28D9", fontSize: 11, fontWeight: 900, padding: "6px 12px", borderRadius: 999, display: "inline-block" }}>
          ⏳ MEMUAT...
        </span>
        <div className="skeleton-denyut" style={{ ...balok("70%", 30, "rgba(255,255,255,0.35)"), marginTop: 16 }} />
        <div className="skeleton-denyut" style={{ ...balok("50%", 30, "rgba(253,230,138,0.55)"), marginTop: 10, animationDelay: "0.15s" }} />
        <div className="skeleton-denyut" style={{ ...balok("90%", 14, "rgba(255,255,255,0.22)"), marginTop: 16, animationDelay: "0.3s" }} />
        <div className="skeleton-denyut" style={{ ...balok("65%", 14, "rgba(255,255,255,0.22)"), marginTop: 8, animationDelay: "0.45s" }} />
        <div style={{ display: "flex", gap: 8, marginTop: 18, flexWrap: "wrap" }}>
          <span className="skeleton-denyut" style={{ background: "linear-gradient(90deg,#F59E0B,#EC4899)", color: "white", padding: "12px 20px", borderRadius: 999, fontWeight: 900, fontSize: 13 }}>
            ⏳ Memuat...
          </span>
          <span style={{ background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.4)", color: "white", padding: "12px 20px", borderRadius: 999, fontWeight: 900, fontSize: 13 }}>
            🔄 Ambil Data...
          </span>
        </div>
      </div>

      {/* 3 KARTU SKELETON - Gelap kayak kartu asli! */}
      <div className="skeleton-grid">
        {["#7C3AED", "#DB2777", "#F59E0B"].map((warna, i) => (
          <div
            key={warna}
            style={{
              background: "linear-gradient(135deg,#1E103A,#2E1065)",
              border: "1px solid #7C3AED",
              borderRadius: 20,
              padding: 16,
              boxSizing: "border-box",
            }}
          >
            <div className="skeleton-denyut" style={{ width: 40, height: 40, background: warna, borderRadius: 12, animationDelay: `${i * 0.15}s` }} />
            <div className="skeleton-denyut" style={{ ...balok("70%", 16, "rgba(255,255,255,0.3)"), marginTop: 12, animationDelay: `${i * 0.15 + 0.1}s` }} />
            <div className="skeleton-denyut" style={{ ...balok("50%", 12, "rgba(196,181,253,0.35)"), marginTop: 8, animationDelay: `${i * 0.15 + 0.2}s` }} />
          </div>
        ))}
      </div>

      <p style={{ textAlign: "center", color: "#C4B5FD", fontSize: 12, fontWeight: 700, marginTop: 16 }}>
        ⏳ Lagi ambil data terbaru dari database... Sebentar ya! ⚡
      </p>
    </div>
  );
}