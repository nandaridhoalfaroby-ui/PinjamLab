// app/admin/page.tsx - Dashboard Admin - AMAN DI HP!
import { supabaseRahasia } from "@/lib/supabase";
import { pastikanAdmin } from "@/lib/sesi";
import { setujuiPeminjaman, tolakPeminjaman } from "@/app/actions";
import { tglIndo } from "@/lib/validasi";
import { keluar } from "@/app/login/actions";
import Link from "next/link";

export const dynamic = "force-dynamic";

const STATUS_VALID = ["menunggu", "disetujui", "ditolak"];

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; info?: string; galat?: string }>;
}) {
  // 👈 INI YANG KEMARIN HILANG! Tanpa ini dashboard kebuka buat semua orang!
  await pastikanAdmin();

  const p = await searchParams;
  const filter = STATUS_VALID.includes(p.status || "") ? p.status! : "Semua";
  const sb = supabaseRahasia();

  // Hitungan diambil langsung dari database, bukan dari 100 data terakhir!
  const hitungStatus = async (status?: string) => {
    let q = sb.from("peminjaman").select("id", { count: "exact", head: true });
    if (status) q = q.eq("status", status);
    const { count } = await q;
    return count || 0;
  };

  let queryList = sb
    .from("peminjaman")
    .select(
      "id, peminjam, keperluan, tanggal, mulai, selesai, jumlah_orang, status, alasan_tolak, ruang:ruang_id (nama, lokasi)"
    )
    .order("dibuat", { ascending: false })
    .limit(100);
  if (filter !== "Semua") queryList = queryList.eq("status", filter);

  const [
    { data: listData, error },
    totalSemua,
    totalMenunggu,
    totalDisetujui,
    totalDitolak,
  ] = await Promise.all([
    queryList,
    hitungStatus(),
    hitungStatus("menunggu"),
    hitungStatus("disetujui"),
    hitungStatus("ditolak"),
  ]);

  const list = listData || [];

  const filterList = [
    { key: "Semua", label: "🏠 Semua", desc: `${totalSemua} permohonan`, grad: "linear-gradient(135deg,#8B5CF6,#EC4899)" },
    { key: "menunggu", label: "⏳ Menunggu", desc: `${totalMenunggu} butuh aksi!`, grad: "linear-gradient(135deg,#F59E0B,#EF4444)" },
    { key: "disetujui", label: "✅ Disetujui", desc: `${totalDisetujui} sudah oke!`, grad: "linear-gradient(135deg,#10B981,#22D3EE)" },
    { key: "ditolak", label: "❌ Ditolak", desc: `${totalDitolak} ditolak`, grad: "linear-gradient(135deg,#EF4444,#EC4899)" },
  ];

  const gradStatus = (s: string) =>
    s === "menunggu"
      ? "linear-gradient(135deg,#F59E0B,#EF4444)"
      : s === "disetujui"
      ? "linear-gradient(135deg,#10B981,#22D3EE)"
      : "linear-gradient(135deg,#EF4444,#EC4899)";

  const labelStatus = (s: string) =>
    s === "menunggu" ? "⏳ MENUNGGU" : s === "disetujui" ? "✅ DISETUJUI" : "❌ DITOLAK";

  return (
    <div style={{ width: "100%", maxWidth: "100%", overflowX: "hidden" }}>
      <style>{`
        .admin-stat { display: grid; grid-template-columns: repeat(auto-fit,minmax(150px,1fr)); gap: 12px; margin-top: 14px; }
        .admin-filter { display: grid; grid-template-columns: repeat(auto-fit,minmax(160px,1fr)); gap: 10px; margin-top: 10px; }
        .admin-detail { display: grid; grid-template-columns: repeat(auto-fit,minmax(140px,1fr)); gap: 10px; font-size: 13px; }
        @media (max-width: 768px) {
          .admin-hero { padding: 24px 18px !important; border-radius: 24px !important; }
          .admin-judul { font-size: 28px !important; }
          .admin-tombol { width: 100%; }
          .admin-tombol a, .admin-tombol form { flex: 1 1 140px; }
          .admin-tombol a { text-align: center; }
          .admin-tombol button { width: 100%; min-height: 44px; }
          .admin-stat, .admin-filter { grid-template-columns: repeat(2,minmax(0,1fr)) !important; }
          .admin-detail { grid-template-columns: repeat(2,minmax(0,1fr)) !important; }
          .admin-aksi form { flex: 1 1 100% !important; }
          .admin-aksi button { width: 100%; min-height: 48px; }
        }
      `}</style>

      <div className="admin-hero" style={{ background: "linear-gradient(135deg,#120826,#2E1065,#6D28D9,#DB2777)", borderRadius: 28, padding: "28px 24px", border: "1px solid rgba(255,255,255,0.25)", boxShadow: "0 20px 60px rgba(109,40,217,0.4)", position: "relative", overflow: "hidden", boxSizing: "border-box" }}>
        <div style={{ position: "absolute", top: -30, right: -20, width: 160, height: 160, background: "radial-gradient(circle,#FBBF24,transparent 70%)", opacity: 0.6, borderRadius: "50%", filter: "blur(10px)" }} />
        <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 14 }}>
          <div style={{ minWidth: 0 }}>
            <span style={{ background: "white", color: "#6D28D9", fontSize: 11, fontWeight: 900, padding: "6px 12px", borderRadius: 999, display: "inline-block" }}>🎛 DASHBOARD ADMIN • SELAMAT DATANG!</span>
            <h1 className="admin-judul" style={{ fontSize: 34, fontWeight: 900, margin: "14px 0 0", color: "white", lineHeight: 1.1 }}>
              Kelola Peminjaman,<br />
              <span style={{ background: "linear-gradient(90deg,#FDE68A,#F472B6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Semudah 1 Klik!</span>
            </h1>
            <p style={{ color: "#DDD6FE", margin: "8px 0 0", maxWidth: 560, lineHeight: 1.6 }}>
              {totalMenunggu > 0 ? (
                <>Ada <b style={{ color: "white" }}>{totalMenunggu} permohonan menunggu</b> persetujuanmu! Yuk bereskan sekarang!</>
              ) : (
                <>Semua permohonan sudah beres! Gak ada yang menunggu! Mantap!</>
              )}
            </p>
          </div>
          <div className="admin-tombol" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Link href="/admin/ruang" style={{ background: "linear-gradient(90deg,#F59E0B,#EC4899)", color: "white", padding: "12px 20px", borderRadius: 999, fontWeight: 900, textDecoration: "none" }}>🏫 Kelola Ruang →</Link>
            <Link href="/" style={{ background: "rgba(0,0,0,0.3)", color: "white", padding: "12px 18px", borderRadius: 999, fontWeight: 800, textDecoration: "none", border: "1px solid rgba(255,255,255,0.4)" }}>🏠 Lihat Beranda</Link>
            <form action={keluar}>
              <button style={{ background: "white", color: "#991B1B", border: "none", borderRadius: 999, padding: "12px 18px", fontWeight: 900, cursor: "pointer" }}>🚪 Keluar</button>
            </form>
          </div>
        </div>
      </div>

      {error && (
        <div style={{ background: "linear-gradient(135deg,#7F1D1D,#991B1B)", border: "1px solid #EF4444", padding: 14, borderRadius: 16, fontWeight: 800, marginTop: 14, color: "white" }}>
          ⚠ Gagal memuat permohonan dari database. Coba refresh ya!
        </div>
      )}
      {p.info && <div style={{ background: "linear-gradient(135deg,#14532D,#15803D)", border: "1px solid #22C55E", padding: 14, borderRadius: 16, fontWeight: 800, marginTop: 14, color: "white", overflowWrap: "anywhere" }}>✅ {p.info}</div>}
      {p.galat && <div style={{ background: "linear-gradient(135deg,#7F1D1D,#991B1B)", border: "1px solid #EF4444", padding: 14, borderRadius: 16, fontWeight: 800, marginTop: 14, color: "white", overflowWrap: "anywhere" }}>⚠ {p.galat}</div>}

      <div className="admin-stat">
        {[
          ["📋", `${totalSemua} Total`, "Semua Permohonan", "linear-gradient(135deg,#8B5CF6,#EC4899)"],
          ["⏳", `${totalMenunggu} Menunggu`, "Butuh Aksi Kamu!", "linear-gradient(135deg,#F59E0B,#EF4444)"],
          ["✅", `${totalDisetujui} Disetujui`, "Sudah Oke!", "linear-gradient(135deg,#10B981,#22D3EE)"],
          ["❌", `${totalDitolak} Ditolak`, "Dengan Alasan", "linear-gradient(135deg,#EF4444,#EC4899)"],
        ].map(([icon, judul, sub, bg]) => (
          <div key={judul} style={{ background: bg, borderRadius: 20, padding: 16, color: "white" }}>
            <div style={{ fontSize: 24 }}>{icon}</div>
            <b style={{ display: "block", marginTop: 6, fontSize: 16 }}>{judul}</b>
            <div style={{ fontSize: 12, opacity: 0.9 }}>{sub}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20 }}>
        <b style={{ color: "white", fontSize: 16 }}>🎯 Saring Status:</b>
        <div className="admin-filter">
          {filterList.map((f) => {
            const aktif = filter === f.key;
            return (
              <Link
                key={f.key}
                href={`/admin${f.key === "Semua" ? "" : `?status=${f.key}`}`}
                style={{ textDecoration: "none", color: "white", background: aktif ? f.grad : "#1E103A", border: aktif ? "1px solid rgba(255,255,255,0.5)" : "1px solid #4C1D95", borderRadius: 18, padding: 14, display: "block", boxShadow: aktif ? "0 10px 30px rgba(236,72,153,0.35)" : "none", position: "relative", boxSizing: "border-box" }}
              >
                {aktif && <span style={{ position: "absolute", top: 10, right: 10, background: "white", color: "#6D28D9", fontSize: 10, fontWeight: 900, padding: "3px 8px", borderRadius: 999 }}>✓ AKTIF</span>}
                <b style={{ fontSize: 14 }}>{f.label}</b>
                <div style={{ fontSize: 12, opacity: 0.9, marginTop: 2 }}>{f.desc}</div>
              </Link>
            );
          })}
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 20, flexWrap: "wrap", gap: 8 }}>
        <h2 style={{ color: "white", fontSize: 20, fontWeight: 900, margin: 0 }}>
          Daftar Permohonan ({list.length})
          {filter !== "Semua" && <> • <span style={{ color: "#FBBF24" }}>{filter.toUpperCase()}</span></>}
        </h2>
        {list.length >= 100 && (
          <span style={{ color: "#C4B5FD", fontSize: 11, fontWeight: 700 }}>Menampilkan 100 terbaru</span>
        )}
      </div>

      <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
        {list.length === 0 ? (
          <div style={{ background: "#1E103A", border: "1px solid #4C1D95", borderRadius: 22, padding: 28, textAlign: "center" }}>
            <div style={{ fontSize: 40 }}>🎉</div>
            <b style={{ color: "white" }}>Gak Ada Permohonan {filter !== "Semua" ? filter : ""}!</b>
            <p style={{ color: "#C4B5FD", fontSize: 13 }}>Coba pilih filter lain, atau tunggu ada yang pinjam!</p>
            <Link href="/admin" style={{ display: "inline-block", marginTop: 10, background: "linear-gradient(90deg,#F59E0B,#EC4899)", color: "white", padding: "12px 18px", borderRadius: 999, fontWeight: 900, textDecoration: "none", fontSize: 13 }}>🏠 Lihat Semua</Link>
          </div>
        ) : (
          list.map((x: any) => (
            <div key={x.id} style={{ background: "linear-gradient(180deg,#2E1065,#1E103A)", border: "1px solid #4C1D95", borderRadius: 22, overflow: "hidden", minWidth: 0 }}>
              <div style={{ background: gradStatus(x.status), padding: "12px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <b style={{ color: "white", overflowWrap: "anywhere" }}>Nomor #{x.id} • {x.ruang?.nama || "Ruang"}</b>
                <span style={{ background: "rgba(0,0,0,0.25)", color: "white", fontSize: 11, fontWeight: 900, padding: "5px 10px", borderRadius: 999 }}>{labelStatus(x.status)}</span>
              </div>
              <div style={{ padding: 18 }}>
                <div className="admin-detail">
                  {[
                    ["👤 PEMINJAM", x.peminjam],
                    ["📅 TANGGAL", tglIndo(x.tanggal)],
                    ["🕐 JAM", `${String(x.mulai).slice(0, 5)} - ${String(x.selesai).slice(0, 5)}`],
                    ["👥 JUMLAH", `${x.jumlah_orang} orang`],
                  ].map(([label, isi]) => (
                    <div key={label} style={{ background: "#120826", border: "1px solid #4C1D95", borderRadius: 12, padding: 10, minWidth: 0, overflowWrap: "anywhere" }}>
                      <span style={{ color: "#A78BFA", fontSize: 11, fontWeight: 800 }}>{label}</span>
                      <br />
                      <b style={{ color: "white" }}>{isi}</b>
                    </div>
                  ))}
                </div>
                <div style={{ color: "#C4B5FD", fontSize: 13, marginTop: 12, lineHeight: 1.6, overflowWrap: "anywhere" }}>
                  📝 <b style={{ color: "white" }}>Keperluan:</b> {x.keperluan}
                  <br />
                  📍 <b style={{ color: "white" }}>Lokasi:</b> {x.ruang?.lokasi || "-"}
                </div>
                {x.status === "ditolak" && (
                  <div style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.5)", color: "#FCA5A5", padding: "10px 12px", borderRadius: 12, fontSize: 13, marginTop: 12, overflowWrap: "anywhere" }}>
                    <b>📢 Alasan Ditolak:</b> {x.alasan_tolak || "-"}
                  </div>
                )}
                {x.status === "menunggu" && (
                  <div className="admin-aksi" style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap", background: "#120826", border: "1px solid #7C3AED", borderRadius: 16, padding: 12 }}>
                    <form action={setujuiPeminjaman} style={{ display: "flex" }}>
                      <input type="hidden" name="id" value={x.id} />
                      <button style={{ background: "linear-gradient(135deg,#10B981,#22D3EE)", color: "white", border: "none", borderRadius: 999, padding: "12px 20px", minHeight: 48, fontWeight: 900, cursor: "pointer", WebkitTapHighlightColor: "transparent" }}>✅ Setujui</button>
                    </form>
                    <form action={tolakPeminjaman} style={{ display: "flex", gap: 6, flex: 1, minWidth: 0, flexWrap: "wrap" }}>
                      <input type="hidden" name="id" value={x.id} />
                      <input
                        name="alasan_tolak"
                        placeholder="Alasan tolak (wajib, min 5 huruf) *"
                        required
                        minLength={5}
                        maxLength={200}
                        style={{ flex: 1, minWidth: 0, minHeight: 48, padding: "10px 14px", borderRadius: 999, border: "1px solid #7C3AED", background: "#1E103A", color: "white", outline: "none", fontSize: 16, boxSizing: "border-box" }}
                      />
                      <button style={{ background: "linear-gradient(135deg,#EF4444,#EC4899)", color: "white", border: "none", borderRadius: 999, padding: "12px 18px", minHeight: 48, fontWeight: 900, cursor: "pointer", WebkitTapHighlightColor: "transparent" }}>❌ Tolak</button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}