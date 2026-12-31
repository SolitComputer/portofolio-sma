import { portofolio } from "@/data/portofolio";
import { warna } from "@/token/warna";

/** Daftar yang benar-benar berisi, supaya bagian kosong bisa dilewati */
export function adaIsi<T>(daftar: readonly T[] | undefined): daftar is readonly T[] {
  return daftar !== undefined && daftar.length > 0;
}

/** Gabungkan potongan teks opsional, contoh: "Kelas 12, SMA X, Bandung" */
export function gabung(bagian: (string | undefined)[], pemisah = ", "): string {
  return bagian.filter((b): b is string => Boolean(b && b.trim())).join(pemisah);
}

function terang(hex: string): number {
  const angka = hex.replace("#", "");
  const kanal = [0, 2, 4].map((i) => {
    const v = parseInt(angka.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * (kanal[0] ?? 0) + 0.7152 * (kanal[1] ?? 0) + 0.0722 * (kanal[2] ?? 0);
}

/** Pilih teks gelap atau putih, mana yang kontrasnya lebih tinggi di atas latar */
export function warnaTeks(latar: string): string {
  const l = terang(latar);
  const kePutih = 1.05 / (l + 0.05);
  const keGelap = (l + 0.05) / (terang(warna.judul) + 0.05);
  return keGelap >= kePutih ? warna.judul : warna.putih;
}

/** Semua link kontak dibuka di tab baru, kecuali mailto: yang membuka aplikasi email */
export function tabBaru(href: string) {
  return href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" };
}

export const urlOg = (nama: string) => `/og/${nama}.png`;

/** Metadata gambar pratinjau yang dipakai semua halaman */
export function metaOg(judul: string, deskripsi: string, nama: string, alamat: string) {
  const gambar = { url: urlOg(nama), width: 1200, height: 630, alt: judul };
  return {
    alternates: { canonical: alamat },
    openGraph: {
      title: judul,
      description: deskripsi,
      url: alamat,
      siteName: portofolio.siswa.nama,
      locale: "id_ID",
      type: "website" as const,
      images: [gambar],
    },
    twitter: { card: "summary_large_image" as const, title: judul, description: deskripsi, images: [gambar] },
  };
}
