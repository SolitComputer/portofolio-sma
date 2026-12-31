/** Bentuk data portofolio. Tanda tanya (?) berarti boleh dihapus. */
import type { NamaIkon } from "@/komponen/Ikon";

export type IdBagian = "home" | "about" | "skills" | "projects" | "education" | "contact";

/** File gambar di folder public/ */
export type Gambar = {
  src: string;
  /** Ukuran asli dalam piksel, supaya halaman tidak melompat saat dimuat */
  lebar: number;
  tinggi: number;
  /** Isi gambar dalam satu kalimat, dibacakan pembaca layar */
  alt: string;
};

export type KepalaBagian = { label: string; judul: string; teks: string };

export type Keahlian = { nama: string; ikon: NamaIkon };

export type Proyek = {
  /** Alamat di halaman proyek: /proyek/#slug-ini. Huruf kecil dan tanda hubung saja */
  slug: string;
  judul: string;
  deskripsi: string;
  gambar: Gambar;
};

export type Pendidikan = { waktu: string; sekolah: string; jurusan?: string };

export type Portofolio = {
  situs: {
    /** true = semua halaman noindex. Ubah ke false setelah datanya asli */
    isDemo: boolean;
    /** Alamat situs setelah online, tanpa garis miring di akhir */
    url: string;
    deskripsi: string;
  };
  siswa: {
    /** Nama tampilan di seluruh situs */
    nama: string;
    /** Untuk CV dan halaman contoh LinkedIn */
    namaLengkap: string;
    lencana: string;
    foto: Gambar;
  };
  kontak: {
    email: string;
    /** Ditulis seperti ingin ditampilkan. Alamat link-nya diatur di `tautan` */
    whatsapp: string;
    domisili: string;
    /** Tanpa https:// */
    linkedin: string;
    /** Diawali @ */
    instagram: string;
  };
  /** Alamat link. Selain mailto: dibuka di tab baru */
  tautan: { instagram: string; linkedin: string; whatsapp: string; email: string };
  sosmed: { nama: string; ikon: NamaIkon; href: string }[];
  /** File CV di folder public/ */
  cv: string;

  menu: { id: IdBagian; nama: string }[];
  home: { sapaan: string; salam: string; teks: string; moto: string[] };
  about: KepalaBagian & {
    info: { label: string; isi: string; ikon: NamaIkon }[];
    kutipan: string;
    sifat: string[];
    gambar: Gambar;
  };
  skills: KepalaBagian & { daftar: Keahlian[] };
  projects: KepalaBagian & { daftar: Proyek[] };
  education: KepalaBagian & { daftar: Pendidikan[]; gambar: Gambar };
  contact: KepalaBagian;

  /** Isi halaman /contoh/... */
  contoh: {
    label: string;
    kembali: string;
    instagram: { judul: string; bio: string; foto: string };
    linkedin: { judul: string; keterangan: string; ringkasan: string; pendidikan: string; keahlian: string };
    whatsapp: {
      judul: string;
      percakapan: string;
      pengunjung: string;
      pesan: { dari: "pengunjung" | "pemilik"; isi: string }[];
    };
  };

  /** Tulisan di tombol dan halaman kecil */
  teks: {
    logo: string;
    lewatiKeIsi: string;
    bukaMenu: string;
    tutupMenu: string;
    ajakanNavbar: string;
    unduhCv: string;
    keAbout: string;
    semuaSkill: string;
    semuaProyek: string;
    detailPendidikan: string;
    kirimPesan: string;
    kembali: string;
    lihatProyek: string;
    judulSifat: string;
    halamanCv: {
      judul: string;
      simpanPdf: string;
      petunjukPdf: string;
      kontak: string;
      sifat: string;
      pendidikan: string;
      keahlian: string;
      proyek: string;
    };
    tidakDitemukan: { judul: string; isi: string; tombol: string };
  };
};

/** Karya contoh dari desain lama, hanya dipakai halaman /karya/[slug] */
export type KaryaLama = {
  slug: string;
  judul: string;
  jenis: string;
  waktu?: string;
  kalimat: string;
  gambar: Gambar;
  /** Warna teks di atasnya menyesuaikan sendiri */
  warnaLatar: string;
  tugas: string;
  pengerjaan: "sendiri" | "kelompok";
  keteranganPengerjaan?: string;
  peran?: string[];
  alat?: string[];
  proses?: { judul: string; isi: string; gambar?: Gambar }[];
  pelajaran?: string;
};
