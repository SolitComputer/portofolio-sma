/**
 * SEMUA ISI SITUS ADA DI FILE INI.
 *
 * Ganti teks di antara tanda kutip dan jangan hapus koma di ujung baris.
 * Cari kata TODO untuk menemukan data yang masih contoh.
 * CV di public/cv.pdf dibuat dari sumber/cv.html, jadi ubah juga file itu lalu jalankan: npm run cv
 */
import type { Portofolio } from "./tipe";

// TODO: data dummy, ganti dengan data asli
const nama = "Nayla Putri";
const namaLengkap = "Nayla Putri Azzahra"; // untuk CV dan halaman contoh LinkedIn
const email = "naylaputri@example.com";
const instagram = "@naylaputri.contoh";
const linkedin = "linkedin.com/in/naylaputri-contoh"; // teks yang tampil, tanpa https://
const whatsapp = "+62 812 3456 7890"; // teks yang tampil

/**
 * SEMUA ALAMAT LINK. Dipakai ikon di Home, section Contact, dan tombol Kirim Pesan.
 * TODO: data dummy, ganti dengan data asli, contoh:
 *   instagram: "https://www.instagram.com/namakamu/"
 *   linkedin:  "https://www.linkedin.com/in/namakamu"
 *   whatsapp:  "https://wa.me/62812..." (angka saja, tanpa + dan spasi)
 */
const tautan = {
  instagram: "/contoh/instagram/",
  linkedin: "/contoh/linkedin/",
  whatsapp: "/contoh/whatsapp/",
  email: `mailto:${email}`,
};

export const portofolio: Portofolio = {
  situs: {
    // TODO: ubah ke false setelah semua data asli, supaya situs bisa muncul di Google.
    isDemo: true,
    // TODO: ganti dengan alamat situs yang sebenarnya.
    url: "https://example.com",
    deskripsi:
      "Portofolio lulusan SMA yang memiliki semangat tinggi untuk belajar, berkembang, dan siap menghadapi tantangan di dunia kerja.",
  },

  siswa: {
    nama,
    namaLengkap,
    lencana: "Fresh Graduate • High School (IPA)",
    // TODO: ganti dengan foto asli (tegak, sekitar 680x930).
    foto: { src: "/images/desain/profil.jpg", lebar: 680, tinggi: 930, alt: `Foto profil ${nama} berseragam putih dengan pita biru tua` },
  },

  kontak: {
    email,
    instagram,
    linkedin,
    whatsapp,
    // TODO: ganti dengan domisili asli.
    domisili: "Indonesia",
  },

  tautan,

  sosmed: [
    { nama: "Instagram", ikon: "instagram", href: tautan.instagram },
    { nama: "LinkedIn", ikon: "linkedin", href: tautan.linkedin },
    { nama: "Email", ikon: "email", href: tautan.email },
  ],

  cv: "/cv.pdf",

  menu: [
    { id: "home", nama: "Home" },
    { id: "about", nama: "About" },
    { id: "skills", nama: "Skills" },
    { id: "projects", nama: "Projects" },
    { id: "education", nama: "Education" },
    { id: "contact", nama: "Contact" },
  ],

  home: {
    sapaan: "Hello, I'm",
    salam: "Selamat datang di portofolio saya!",
    teks: "Saya adalah lulusan SMA yang memiliki semangat tinggi untuk belajar, berkembang, dan siap menghadapi tantangan di dunia kerja.",
    moto: ["Dream Big", "Work Hard"],
  },

  about: {
    label: "About Me",
    judul: "Tentang Saya",
    teks: "Saya adalah lulusan SMA dengan minat besar di bidang teknologi, desain, dan pengembangan diri. Saya dikenal sebagai pribadi yang disiplin, bertanggung jawab, mudah beradaptasi, dan selalu ingin belajar hal baru.",
    info: [
      { label: "Status", isi: "Fresh Graduate", ikon: "orang" },
      { label: "Pendidikan", isi: "SMA (IPA)", ikon: "toga" },
      { label: "Domisili", isi: "Indonesia", ikon: "pin" },
    ],
    kutipan: "Terus belajar, berkembang, dan memberikan kontribusi terbaik di setiap kesempatan.",
    sifat: ["Disiplin", "Kreatif", "Komunikatif", "Bekerja Sama", "Adaptif"],
    gambar: {
      src: "/images/desain/tentang.jpg",
      lebar: 900,
      tinggi: 1800,
      alt: "Meja dengan laptop dan vas bunga, empat foto polaroid tertempel di dinding ungu muda",
    },
  },

  skills: {
    label: "My Skills",
    judul: "Keahlian Saya",
    teks: "Berikut adalah kemampuan dan keterampilan yang saya miliki:",
    daftar: [
      { nama: "Microsoft Office", ikon: "office" },
      { nama: "Desain Grafis", ikon: "palet" },
      { nama: "Komunikasi", ikon: "chat" },
      { nama: "Teamwork", ikon: "tim" },
      { nama: "Problem Solving", ikon: "lampu" },
      { nama: "Manajemen Waktu", ikon: "jam" },
    ],
  },

  projects: {
    label: "My Projects",
    judul: "Proyek Saya",
    teks: "Beberapa karya dan kegiatan yang pernah saya lakukan selama ini.",
    // TODO: ganti gambar dan deskripsi dengan proyek asli.
    daftar: [
      // TODO: data dummy, ganti dengan proyek asli
      {
        slug: "karya-tulis-ilmiah",
        judul: "Karya Tulis Ilmiah",
        deskripsi: "Penelitian sederhana tentang pengaruh cahaya pada tanaman.",
        gambar: { src: "/images/desain/karya-tulis.jpg", lebar: 1300, tinggi: 1080, alt: "Laptop menampilkan karya tulis ilmiah tentang pertumbuhan tanaman" },
      },
      {
        slug: "desain-presentasi",
        judul: "Desain Presentasi",
        deskripsi: "Desain presentasi modern untuk kegiatan sekolah.",
        gambar: { src: "/images/desain/proyek-2.jpg", lebar: 1300, tinggi: 1080, alt: "Enam slide presentasi kegiatan siswa bernuansa ungu" },
      },
      {
        slug: "poster-kegiatan",
        judul: "Poster Kegiatan",
        deskripsi: "Poster untuk acara sekolah dan organisasi.",
        gambar: { src: "/images/desain/proyek-3.jpg", lebar: 1300, tinggi: 1080, alt: "Poster Pentas Seni berdiri di atas meja di antara dua pot tanaman" },
      },
    ],
  },

  education: {
    label: "Education",
    judul: "Riwayat Pendidikan",
    teks: "Pendidikan adalah langkah awal untuk mencapai masa depan yang lebih baik.",
    // TODO: ganti dengan nama sekolah dan tahun yang asli.
    daftar: [
      { waktu: "2023 – 2026", sekolah: "SMA Negeri 1", jurusan: "Jurusan IPA" },
      { waktu: "2020 – 2023", sekolah: "SMP Negeri 1" },
      { waktu: "2017 – 2020", sekolah: "SD Negeri 1" },
    ],
    gambar: { src: "/images/desain/wisuda.png", lebar: 696, tinggi: 736, alt: "Topi wisuda dan gulungan ijazah berpita merah muda" },
  },

  contact: {
    label: "Contact",
    judul: "Hubungi Saya",
    teks: "Jika ada pertanyaan, kerjasama, atau informasi lebih lanjut, jangan ragu untuk menghubungi saya melalui kontak berikut:",
  },

  /** Halaman /contoh/... yang dibuka selama link di atas belum diganti dengan link asli */
  contoh: {
    label: "Akun contoh",
    kembali: "Kembali ke portofolio",
    // TODO: data dummy, ganti dengan data asli
    instagram: {
      judul: "Contoh Instagram",
      bio: "Fresh Graduate SMA (IPA) • Suka desain dan teknologi",
      foto: "Foto",
    },
    linkedin: {
      judul: "Contoh LinkedIn",
      keterangan: "Fresh Graduate • SMA (IPA)",
      ringkasan: "Ringkasan",
      pendidikan: "Pendidikan",
      keahlian: "Keahlian",
    },
    whatsapp: {
      judul: "Contoh WhatsApp",
      percakapan: "Contoh percakapan",
      pengunjung: "Pengunjung",
      pesan: [
        { dari: "pengunjung", isi: "Halo, selamat siang. Saya melihat portofolio Nayla dan tertarik dengan poster kegiatannya." },
        { dari: "pemilik", isi: "Halo, selamat siang. Terima kasih sudah mampir ke portofolio saya. Ada yang bisa saya bantu?" },
        { dari: "pengunjung", isi: "Boleh saya kirim pertanyaan lewat email?" },
        { dari: "pemilik", isi: `Tentu, silakan kirim ke ${email}. Terima kasih.` },
      ],
    },
  },

  teks: {
    logo: "Portfolio.",
    lewatiKeIsi: "Langsung ke isi",
    bukaMenu: "Buka menu",
    tutupMenu: "Tutup menu",
    ajakanNavbar: "Let's Talk",
    unduhCv: "Download CV",
    keAbout: "About Me",
    semuaSkill: "Lihat Semua Skill",
    semuaProyek: "Lihat Semua Project",
    detailPendidikan: "Lihat Detail",
    kirimPesan: "Kirim Pesan",
    kembali: "Kembali",
    lihatProyek: "Lihat proyek",
    judulSifat: "Sifat Saya",
    halamanCv: {
      judul: "Curriculum Vitae",
      simpanPdf: "Cetak atau simpan PDF",
      petunjukPdf: "Di jendela cetak, pilih tujuan \"Simpan sebagai PDF\" dengan kertas A4.",
      kontak: "Kontak",
      sifat: "Sifat",
      pendidikan: "Riwayat Pendidikan",
      keahlian: "Keahlian",
      proyek: "Proyek",
    },
    tidakDitemukan: {
      judul: "Halaman tidak ditemukan",
      isi: "Mungkin alamatnya salah ketik, atau halamannya sudah dipindah.",
      tombol: "Kembali ke Home",
    },
  },
};
