/**
 * TOKEN WARNA. Satu-satunya tempat mengganti warna situs.
 *
 * Nilai di sini dipakai CSS (lewat variabel --warna-*, lihat app/layout.tsx dan
 * app/globals.css), gambar Open Graph, dan warna bilah browser di HP.
 */
export const warna = {
  judul: "#2A203A",
  isi: "#3F3650",
  menu: "#1E112B",
  /** Ungu utama: tombol solid, ikon, tahun */
  ungu: "#745899",
  /** Hanya untuk garis dan hiasan. Kontrasnya kurang untuk teks kecil */
  aksen: "#8C78B9",
  putih: "#FFFFFF",

  /** Gradasi latar halaman */
  latarLavender: "#F4E1FD",
  latarPucat: "#FBEEF6",
  latarPink: "#FDD8EF",
  latarKrem: "#FEF4EA",

  /** Bentuk dekorasi */
  pink: "#F4C8EA",
  peach: "#FDE8EE",
  lavender: "#DFCAF5",
  lavenderTua: "#C9B7EE",

  kartu: "#FBF4F6",
  lencana: "#E2D2F9",
  sosmed: "#E3CEEE",
  latarFoto: "#D9C6E8",
} as const;
