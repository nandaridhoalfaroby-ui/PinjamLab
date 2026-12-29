// app/actions.ts - Server Actions - AMAN DI HP + ANTI BOLONG!
"use server";

import { supabaseRahasia } from "@/lib/supabase";
import { pastikanAdmin } from "@/lib/sesi";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

const hariIniWIB = () => {
  const teks = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric", month: "2-digit", day: "2-digit",
  }).format(new Date());
  return new Date(teks + "T00:00:00");
};

// Samakan format jam jadi HH:MM, DAN pastikan jamnya beneran ada!
// Tanpa cek ini, 07:99 dan 25:00 lolos!
const rapikanJam = (j: string) => {
  const cocok = /^(\d{1,2}):(\d{2})/.exec(j.trim());
  if (!cocok) return "";
  const jam = Number(cocok[1]);
  const menit = Number(cocok[2]);
  if (jam > 23 || menit > 59) return "";
  return String(jam).padStart(2, "0") + ":" + cocok[2];
};

// Tanggal harus beneran ada. 2026-02-31 itu gak ada,
// tapi new Date() diam-diam nggeser jadi 3 Maret!
const tanggalValid = (teks: string) => {
  const cocok = /^(\d{4})-(\d{2})-(\d{2})$/.exec(teks);
  if (!cocok) return null;
  const [tahun, bulan, hari] = [Number(cocok[1]), Number(cocok[2]), Number(cocok[3])];
  const tgl = new Date(tahun, bulan - 1, hari);
  if (tgl.getFullYear() !== tahun || tgl.getMonth() !== bulan - 1 || tgl.getDate() !== hari) return null;
  return tgl;
};

// % dan _ itu wildcard di ilike. Tanpa ini, nama "%" nyocokin semua nama!
const amanIlike = (teks: string) => teks.replace(/[%_\\]/g, "\\$&");

const bilanganBulat = (nilai: unknown) => {
  const angka = Number(nilai);
  return Number.isInteger(angka) ? angka : NaN;
};

// ============ 0. AJUKAN PINJAM (buat /pinjam, pake useActionState!) ============
export async function ajukanPinjam(prev: any, formData: FormData) {
  const isian: any = {
    ruang_id: String(formData.get("ruang_id") || ""),
    peminjam: String(formData.get("peminjam") || ""),
    keperluan: String(formData.get("keperluan") || ""),
    tanggal: String(formData.get("tanggal") || ""),
    mulai: rapikanJam(String(formData.get("mulai") || "")),
    selesai: rapikanJam(String(formData.get("selesai") || "")),
    jumlah_orang: String(formData.get("jumlah_orang") || ""),
  };

  const galat: any = {};
  const ruang_id = bilanganBulat(isian.ruang_id);
  const jumlah_orang = bilanganBulat(isian.jumlah_orang);

  if (!ruang_id || ruang_id < 1) galat.ruang_id = "Pilih ruang dulu ya!";
  if (isian.peminjam.trim().length < 3 || isian.peminjam.trim().length > 40)
    galat.peminjam = "Nama peminjam harus 3-40 huruf!";
  if (isian.keperluan.trim().length < 5 || isian.keperluan.trim().length > 120)
    galat.keperluan = "Keperluan harus 5-120 huruf!";
  if (!isian.tanggal) galat.tanggal = "Tanggal wajib diisi!";
  if (!isian.mulai || !isian.selesai) galat.jam = "Jam mulai & selesai wajib diisi!";
  if (!jumlah_orang || jumlah_orang < 1) galat.jumlah_orang = "Jumlah orang minimal 1, bilangan bulat ya!";

  if (Object.keys(galat).length > 0) return { sukses: false, galat, isian, pesan: "" };

  const tglPinjam = tanggalValid(isian.tanggal);
  if (!tglPinjam) {
    return { sukses: false, galat: { tanggal: "Tanggalnya gak valid!" }, isian, pesan: "" };
  }
  const selisihHari = Math.round((tglPinjam.getTime() - hariIniWIB().getTime()) / 86400000);

  if (selisihHari < 0) galat.tanggal = "Tanggal gak boleh kemarin! Pilih hari ini / ke depan!";
  else if (selisihHari > 60) galat.tanggal = "Tanggal maks 60 hari ke depan!";
  else if (tglPinjam.getDay() === 0 || tglPinjam.getDay() === 6)
    galat.tanggal = "Gak boleh Sabtu / Minggu! Pilih Senin-Jumat!";

  const keMenit = (j: string) => {
    const [h, m] = j.split(":").map(Number);
    return h * 60 + m;
  };
  const mulaiM = keMenit(isian.mulai);
  const selesaiM = keMenit(isian.selesai);
  if (mulaiM < 7 * 60 || selesaiM > 17 * 60) galat.jam = "Jam pinjam cuma 07:00 - 17:00!";
  else if (selesaiM <= mulaiM) galat.jam = "Jam selesai harus lebih besar dari jam mulai!";
  else if (selesaiM - mulaiM > 3 * 60) galat.jam = "Durasi maks 3 jam!";

  if (Object.keys(galat).length > 0) return { sukses: false, galat, isian, pesan: "" };

  const sb = supabaseRahasia();
  const namaBersih = isian.peminjam.trim().replace(/\s+/g, " ");

  const { data: ruang, error: galatRuang } = await sb
    .from("ruang").select("id, nama, kapasitas, aktif").eq("id", ruang_id).maybeSingle();
  if (galatRuang) {
    console.error("ajukanPinjam ruang:", galatRuang.message);
    return { sukses: false, galat: { umum: "Lagi ada gangguan, coba lagi ya!" }, isian, pesan: "" };
  }
  if (!ruang) return { sukses: false, galat: { ruang_id: "Ruang tidak ditemukan!" }, isian, pesan: "" };
  if (!ruang.aktif)
    return { sukses: false, galat: { ruang_id: "Ruang ini lagi nonaktif! Pilih ruang lain!" }, isian, pesan: "" };
  if (jumlah_orang > Number(ruang.kapasitas)) {
    return {
      sukses: false,
      galat: { jumlah_orang: `Kapasitas ${ruang.nama} cuma ${ruang.kapasitas} orang! Kamu isi ${jumlah_orang}!` },
      isian, pesan: "",
    };
  }

  // ANTI DOUBLE-TAP
  const { data: kembar } = await sb
    .from("peminjaman")
    .select("id, status")
    .eq("ruang_id", ruang_id)
    .eq("tanggal", isian.tanggal)
    .eq("mulai", isian.mulai)
    .eq("selesai", isian.selesai)
    .ilike("peminjam", amanIlike(namaBersih))
    .in("status", ["menunggu", "disetujui"])
    .limit(1);

  if (kembar && kembar.length > 0) {
    return {
      sukses: true, galat: {}, isian: {},
      pesan: `Pengajuanmu udah masuk kok! Nomor peminjaman kamu: ${kembar[0].id} (status: ${kembar[0].status}). Gak usah kirim lagi ya! Cek di /cek pake nomor ${kembar[0].id} + nama "${namaBersih}"!`,
    };
  }

  const { data: bentrok } = await sb
    .from("peminjaman")
    .select("id")
    .eq("ruang_id", ruang_id)
    .eq("tanggal", isian.tanggal)
    .eq("status", "disetujui")
    .lt("mulai", isian.selesai)
    .gt("selesai", isian.mulai)
    .limit(1);

  if (bentrok && bentrok.length > 0) {
    return {
      sukses: false,
      galat: { umum: "BENTROK! Jam itu sudah dibooking dan disetujui! Pilih jam lain!" },
      isian, pesan: "",
    };
  }

  const { data, error } = await sb
    .from("peminjaman")
    .insert({
      ruang_id,
      peminjam: namaBersih,
      keperluan: isian.keperluan.trim(),
      tanggal: isian.tanggal,
      mulai: isian.mulai,
      selesai: isian.selesai,
      jumlah_orang,
      status: "menunggu",
    })
    .select("id")
    .single();

  if (error) {
    console.error("ajukanPinjam insert:", error.message);
    return { sukses: false, galat: { umum: "Gagal kirim, coba lagi ya!" }, isian, pesan: "" };
  }

  revalidatePath("/admin");
  revalidatePath("/peminjaman");

  return {
    sukses: true, galat: {}, isian: {},
    pesan: `Yeay! Pengajuanmu berhasil! Nomor peminjaman kamu: ${data?.id}. Simpan nomor ini! Cek statusnya di /cek pake nomor ${data?.id} + nama "${namaBersih}"!`,
  };
}

// ============ 1. SETUJUI PEMINJAMAN ============
export async function setujuiPeminjaman(formData: FormData) {
  await pastikanAdmin();
  const id = bilanganBulat(formData.get("id"));
  if (!id || id < 1) redirect("/admin?galat=" + encodeURIComponent("Nomor permohonan gak valid!"));

  const sb = supabaseRahasia();
  const { data: target } = await sb.from("peminjaman").select("*").eq("id", id).maybeSingle();
  if (!target) redirect("/admin?galat=" + encodeURIComponent("Permohonan tidak ditemukan!"));
  if (target.status !== "menunggu") {
    redirect("/admin?galat=" + encodeURIComponent(`Permohonan Nomor ${id} sudah ${target.status}, gak bisa diubah lagi!`));
  }

  const { data: bentrok } = await sb
    .from("peminjaman")
    .select("id")
    .eq("ruang_id", target.ruang_id)
    .eq("tanggal", target.tanggal)
    .eq("status", "disetujui")
    .neq("id", id)
    .lt("mulai", target.selesai)
    .gt("selesai", target.mulai)
    .limit(1);
  if (bentrok && bentrok.length > 0) {
    redirect("/admin?galat=" + encodeURIComponent(`Gagal! Bentrok dengan permohonan Nomor ${bentrok[0].id} yang sudah disetujui!`));
  }

  // .eq("status","menunggu") = kalau barusan diubah orang lain, update ini gak kena!
  const { data: berubah, error } = await sb
    .from("peminjaman")
    .update({ status: "disetujui", alasan_tolak: null })
    .eq("id", id)
    .eq("status", "menunggu")
    .select("id");
  if (error) {
    console.error("setujuiPeminjaman:", error.message);
    redirect("/admin?galat=" + encodeURIComponent("Gagal setujui, coba lagi ya!"));
  }
  if (!berubah || berubah.length === 0) {
    redirect("/admin?galat=" + encodeURIComponent(`Permohonan Nomor ${id} barusan sudah diubah!`));
  }
  revalidatePath("/admin");
  revalidatePath("/peminjaman");
  revalidatePath("/cek");
  redirect("/admin?info=" + encodeURIComponent(`Yeay! Permohonan Nomor ${id} berhasil DISETUJUI!`));
}

// ============ 2. TOLAK PEMINJAMAN ============
export async function tolakPeminjaman(formData: FormData) {
  await pastikanAdmin();
  const id = bilanganBulat(formData.get("id"));
  const alasan = String(formData.get("alasan_tolak") || "").trim();
  if (!id || id < 1) redirect("/admin?galat=" + encodeURIComponent("Nomor permohonan gak valid!"));
  if (alasan.length < 5 || alasan.length > 200) {
    redirect("/admin?galat=" + encodeURIComponent("Alasan tolak wajib 5-200 huruf!"));
  }
  const { data: berubah, error } = await supabaseRahasia()
    .from("peminjaman")
    .update({ status: "ditolak", alasan_tolak: alasan })
    .eq("id", id)
    .eq("status", "menunggu")
    .select("id");
  if (error) {
    console.error("tolakPeminjaman:", error.message);
    redirect("/admin?galat=" + encodeURIComponent("Gagal tolak, coba lagi ya!"));
  }
  if (!berubah || berubah.length === 0) {
    redirect("/admin?galat=" + encodeURIComponent(`Permohonan Nomor ${id} sudah diproses, gak bisa ditolak lagi!`));
  }
  revalidatePath("/admin");
  revalidatePath("/peminjaman");
  revalidatePath("/cek");
  redirect("/admin?info=" + encodeURIComponent(`Permohonan Nomor ${id} berhasil DITOLAK!`));
}

// ============ 3. SIMPAN RUANG BARU ============
export async function simpanRuang(formData: FormData) {
  await pastikanAdmin();
  const nama = String(formData.get("nama") || "").trim().replace(/\s+/g, " ");
  const jenis = String(formData.get("jenis") || "lab");
  const kapasitas = bilanganBulat(formData.get("kapasitas"));
  const lokasi = String(formData.get("lokasi") || "").trim();

  if (nama.length < 3 || nama.length > 40)
    redirect("/admin/ruang?galat=" + encodeURIComponent("Nama ruang harus 3-40 huruf!"));
  if (!["lab", "kelas", "aula"].includes(jenis))
    redirect("/admin/ruang?galat=" + encodeURIComponent("Jenis harus lab / kelas / aula!"));
  if (!kapasitas || kapasitas < 1 || kapasitas > 1000)
    redirect("/admin/ruang?galat=" + encodeURIComponent("Kapasitas harus 1-1000 orang, bilangan bulat ya!"));
  if (!lokasi || lokasi.length > 80)
    redirect("/admin/ruang?galat=" + encodeURIComponent("Lokasi wajib diisi, maks 80 huruf!"));

  const sb = supabaseRahasia();
  const { data: duplikat } = await sb.from("ruang").select("id").ilike("nama", amanIlike(nama)).limit(1);
  if (duplikat && duplikat.length > 0) {
    redirect("/admin/ruang?galat=" + encodeURIComponent(`Nama "${nama}" sudah ada! Pakai nama lain!`));
  }
  const { error } = await sb.from("ruang").insert({ nama, jenis, kapasitas, lokasi, aktif: true });
  if (error) {
    console.error("simpanRuang:", error.message);
    redirect("/admin/ruang?galat=" + encodeURIComponent("Gagal tambah ruang, coba lagi ya!"));
  }
  revalidatePath("/admin/ruang");
  revalidatePath("/ruang");
  revalidatePath("/");
  redirect("/admin/ruang?info=" + encodeURIComponent(`Yeay! Ruang "${nama}" berhasil ditambah!`));
}

// ============ 4. TOGGLE AKTIF / NONAKTIF RUANG ============
export async function toggleRuang(formData: FormData) {
  await pastikanAdmin();
  const id = bilanganBulat(formData.get("id"));
  if (!id || id < 1) redirect("/admin/ruang?galat=" + encodeURIComponent("Nomor ruang gak valid!"));

  const sb = supabaseRahasia();
  const { data: ruang } = await sb.from("ruang").select("aktif, nama").eq("id", id).maybeSingle();
  if (!ruang) redirect("/admin/ruang?galat=" + encodeURIComponent("Ruang tidak ditemukan!"));

  const { error } = await sb.from("ruang").update({ aktif: !ruang.aktif }).eq("id", id);
  if (error) {
    console.error("toggleRuang:", error.message);
    redirect("/admin/ruang?galat=" + encodeURIComponent("Gagal ubah status, coba lagi ya!"));
  }
  revalidatePath("/admin/ruang");
  revalidatePath("/ruang");
  revalidatePath("/");
  redirect("/admin/ruang?info=" + encodeURIComponent(
    ruang.aktif ? `Ruang "${ruang.nama}" berhasil DINONAKTIFKAN!` : `Ruang "${ruang.nama}" berhasil DIAKTIFKAN!`
  ));
}

// ============ 5. HAPUS RUANG ============
export async function hapusRuang(formData: FormData) {
  await pastikanAdmin();
  const id = bilanganBulat(formData.get("id"));
  if (!id || id < 1) redirect("/admin/ruang?galat=" + encodeURIComponent("Nomor ruang gak valid!"));

  const sb = supabaseRahasia();
  const { data: dipakai } = await sb.from("peminjaman").select("id").eq("ruang_id", id).limit(1);
  if (dipakai && dipakai.length > 0) {
    redirect("/admin/ruang?galat=" + encodeURIComponent("Ruang ini gak bisa dihapus, udah ada riwayat peminjamannya! Nonaktifkan aja!"));
  }
  const { error } = await sb.from("ruang").delete().eq("id", id);
  if (error) {
    console.error("hapusRuang:", error.message);
    redirect("/admin/ruang?galat=" + encodeURIComponent("Gagal hapus ruang, coba lagi ya!"));
  }
  revalidatePath("/admin/ruang");
  revalidatePath("/ruang");
  revalidatePath("/");
  redirect("/admin/ruang?info=" + encodeURIComponent(`Ruang Nomor ${id} berhasil DIHAPUS!`));
}

// ============ 6. BUAT PEMINJAMAN (cadangan, 1 argumen) ============
export async function buatPeminjaman(formData: FormData) {
  const hasil = await ajukanPinjam(null, formData);
  if (!hasil.sukses) {
    const pesanGalat = Object.values(hasil.galat)[0] || "Semua kolom wajib diisi!";
    redirect("/pinjam?galat=" + encodeURIComponent(String(pesanGalat)));
  }
  redirect("/pinjam?info=" + encodeURIComponent(hasil.pesan));
}