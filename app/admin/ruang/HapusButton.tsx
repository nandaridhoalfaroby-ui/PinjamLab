// app/admin/ruang/HapusButton.tsx - Tombol Hapus + Confirm - CLIENT COMPONENT!
"use client";
import { useFormStatus } from "react-dom";
import { hapusRuang } from "@/app/actions";

function Tombol({ nama }: { nama: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={`Hapus ruang ${nama}`}
      style={{
        width: "100%",
        minHeight: 44,
        background: pending
          ? "#7F1D1D"
          : "linear-gradient(135deg,#EF4444,#EC4899)",
        color: "white",
        border: "none",
        borderRadius: 999,
        padding: "10px 14px",
        fontWeight: 900,
        cursor: pending ? "wait" : "pointer",
        fontSize: 12,
        opacity: pending ? 0.7 : 1,
        WebkitTapHighlightColor: "transparent",
      }}
    >
      {pending ? "⏳ Menghapus..." : "🗑 Hapus"}
    </button>
  );
}

export default function HapusButton({ id, nama }: { id: number; nama: string }) {
  return (
    <form
      action={hapusRuang}
      onSubmit={(e) => {
        if (
          !confirm(
            `Yakin hapus "${nama}"?\n\nPeminjaman ruang ini ikut kehapus dan gak bisa dibalikin!`
          )
        ) {
          e.preventDefault();
        }
      }}
      style={{ flex: 1, minWidth: 0 }}
    >
      <input type="hidden" name="id" value={id} />
      <Tombol nama={nama} />
    </form>
  );
}