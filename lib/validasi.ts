// lib/validasi.ts - SEMUA ATURAN WAJIB DI SOAL!

// Tanggal hari ini menurut WIB, bukan jam server!
export function hariIniWIB(): Date {
  const teks = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  const [tahun, bulan, hari] = teks.split("-").map(Number);
  return new Date(tahun, bulan - 1, hari);
}

// Tanggal harus beneran ada di kalender.
// Tanpa ini, 2026-02-31 diam-diam berubah jadi 3 Maret!
export function parseTanggal(tanggal: string): Date | null {
  const cocok = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(tanggal || "").trim());
  if (!cocok) return null;

  const tahun = Number(cocok[1]);
  const bulan = Number(cocok[2]);
  const hari = Number(cocok[3]);
  const t = new Date(tahun, bulan - 1, hari);

  if (
    t.getFullYear() !== tahun ||
    t.getMonth() !== bulan - 1 ||
    t.getDate() !== hari
  ) {
    return null;
  }

  return t;
}

export function cekTanggal(tanggal: string): string | null {
  if (!tanggal) return "Tanggal wajib diisi!";

  const t = parseTanggal(tanggal);
  if (!t) return "Tanggalnya gak valid!";

  const hariIni = hariIniWIB();
  const selisihHari = Math.round(
    (t.getTime() - hariIni.getTime()) / 86400000
  );

  if (selisihHari < 0) return "Tanggal tidak boleh kemarin / sudah lewat!";
  if (selisihHari > 60) return "Tanggal paling jauh 60 hari ke depan!";

  const hari = t.getDay(); // 0=Minggu, 6=Sabtu
  if (hari === 0 || hari === 6) return "Tidak boleh pinjam Sabtu / Minggu!";

  return null;
}

// Samakan jam jadi HH:MM dan pastikan jamnya beneran ada.
// 7:5, 07:99, 25:00, dan teks kosong semuanya ditolak!
export function rapikanJam(jam: string): string {
  const cocok = /^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(
    String(jam || "").trim()
  );
  if (!cocok) return "";

  const jamAngka = Number(cocok[1]);
  const menitAngka = Number(cocok[2]);

  if (jamAngka > 23 || menitAngka > 59) return "";

  return (
    String(jamAngka).padStart(2, "0") +
    ":" +
    String(menitAngka).padStart(2, "0")
  );
}

function keMenit(jam: string): number | null {
  const rapi = rapikanJam(jam);
  if (!rapi) return null;

  const [j, m] = rapi.split(":").map(Number);
  return j * 60 + m;
}

export function cekJam(mulai: string, selesai: string): string | null {
  const mulaiMenit = keMenit(mulai);
  const selesaiMenit = keMenit(selesai);

  if (mulaiMenit === null || selesaiMenit === null) {
    return "Jam mulai dan jam selesai wajib diisi dengan benar!";
  }

  if (mulaiMenit < 7 * 60 || selesaiMenit > 17 * 60) {
    return "Jam pinjam hanya 07:00 - 17:00!";
  }

  if (selesaiMenit <= mulaiMenit) {
    return "Jam selesai harus setelah jam mulai!";
  }

  if (selesaiMenit - mulaiMenit > 180) {
    return "Durasi paling lama 3 jam!";
  }

  return null;
}

export function bentrok(
  aMulai: string,
  aSelesai: string,
  bMulai: string,
  bSelesai: string
): boolean {
  const a1 = keMenit(aMulai);
  const a2 = keMenit(aSelesai);
  const b1 = keMenit(bMulai);
  const b2 = keMenit(bSelesai);

  // Jam gak valid jangan dianggap aman.
  // Validasi dulu pakai cekJam sebelum fungsi ini dipakai.
  if (a1 === null || a2 === null || b1 === null || b2 === null) return true;
  if (a2 <= a1 || b2 <= b1) return true;

  // Selesai tepat saat yang lain mulai itu TIDAK bentrok.
  // Contoh 07:00-09:00 dan 09:00-10:00 boleh.
  return a1 < b2 && b1 < a2;
}

export function tglIndo(t: string): string {
  if (!t) return "-";

  // Database bisa ngasih "2026-12-29" atau timestamp lengkap.
  const bagianTanggal = String(t).slice(0, 10);
  const tanggal = parseTanggal(bagianTanggal);

  if (!tanggal) return "-";

  return tanggal.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}