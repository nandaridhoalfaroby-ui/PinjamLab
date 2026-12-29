"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginForm() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);
  const [lihat, setLihat] = useState(false);

  const masuk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    const username = user.trim();
    if (!username || !pass) {
      setPesan("❌ Username dan password wajib diisi!");
      return;
    }

    setLoading(true);
    setPesan("");

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password: pass }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.sukses) {
        setPesan("❌ " + (data?.galat || "Username atau password salah!"));
        setPass("");
        setLoading(false);
        return;
      }

      setPesan("✅ Login berhasil! Lagi masuk...");
      window.location.href = "/admin";
    } catch {
      setPesan("❌ Gagal terhubung ke server. Coba lagi ya!");
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    minHeight: 52,
    padding: "12px 16px",
    borderRadius: 14,
    border: "2px solid #7C3AED",
    outline: "none",
    fontSize: 16,
    color: "white",
    background: "#120826",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 420,
        margin: "20px auto",
        display: "grid",
        gap: 16,
        boxSizing: "border-box",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 48 }}>🔑</div>
        <h1 style={{ color: "white", fontSize: 26, fontWeight: 900, margin: "8px 0" }}>
          Login Admin
        </h1>
        <p style={{ color: "#DDD6FE", fontSize: 13, margin: 0 }}>
          Hanya admin / TU yang boleh masuk!
        </p>
      </div>

      {pesan && (
        <div
          role="alert"
          style={{
            background: pesan.startsWith("✅")
              ? "linear-gradient(135deg,#14532D,#15803D)"
              : "linear-gradient(135deg,#7F1D1D,#991B1B)",
            border: pesan.startsWith("✅")
              ? "1px solid #22C55E"
              : "1px solid #EF4444",
            color: "white",
            padding: 12,
            borderRadius: 12,
            fontSize: 13,
            fontWeight: 800,
            textAlign: "center",
            overflowWrap: "anywhere",
          }}
        >
          {pesan}
        </div>
      )}

      <form
        onSubmit={masuk}
        style={{
          background: "linear-gradient(135deg,#1E103A,#2E1065)",
          border: "1px solid #7C3AED",
          borderRadius: 24,
          padding: 20,
          display: "grid",
          gap: 12,
          boxShadow: "0 16px 50px rgba(0,0,0,0.3)",
          boxSizing: "border-box",
        }}
      >
        <label
          htmlFor="username"
          style={{ fontSize: 12, fontWeight: 800, color: "#DDD6FE" }}
        >
          👤 USERNAME
        </label>
        <input
          id="username"
          name="username"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          autoComplete="username"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required
          style={inputStyle}
        />

        <label
          htmlFor="password"
          style={{ fontSize: 12, fontWeight: 800, color: "#DDD6FE" }}
        >
          🔒 PASSWORD
        </label>
        <div style={{ position: "relative" }}>
          <input
            id="password"
            name="password"
            type={lihat ? "text" : "password"}
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            autoComplete="current-password"
            required
            style={{ ...inputStyle, paddingRight: 56 }}
          />
          <button
            type="button"
            onClick={() => setLihat((v) => !v)}
            aria-label={lihat ? "Sembunyikan password" : "Lihat password"}
            style={{
              position: "absolute",
              right: 4,
              top: "50%",
              transform: "translateY(-50%)",
              width: 44,
              height: 44,
              background: "transparent",
              border: "none",
              cursor: "pointer",
              fontSize: 18,
              WebkitTapHighlightColor: "transparent",
            }}
          >
            {lihat ? "🙈" : "👁"}
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            minHeight: 52,
            background: loading
              ? "#4C1D95"
              : "linear-gradient(90deg,#7C3AED,#DB2777)",
            color: "white",
            padding: "13px",
            borderRadius: 999,
            fontWeight: 900,
            border: "none",
            cursor: loading ? "wait" : "pointer",
            fontSize: 15,
            opacity: loading ? 0.75 : 1,
            WebkitTapHighlightColor: "transparent",
          }}
        >
          {loading ? "⏳ Lagi ngecek..." : "Masuk ke Admin →"}
        </button>
      </form>

      <Link
        href="/"
        style={{
          textAlign: "center",
          color: "white",
          fontWeight: 800,
          fontSize: 13,
          textDecoration: "none",
          padding: 10,
        }}
      >
        ← Balik ke Beranda
      </Link>
    </div>
  );
}