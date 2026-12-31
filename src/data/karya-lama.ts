/**
 * ARSIP: enam karya contoh (fiktif) dari desain lama.
 * Hanya dipakai halaman /karya/[slug], yang tidak lagi ditautkan dari menu.
 * TODO: kalau halaman itu tidak diperlukan, hapus file ini, src/app/karya, public/karya, dan public/proses.
 */
import type { KaryaLama } from "./tipe";

export const karyaLama: KaryaLama[] = [
  {
    slug: "poster-pentas-seni",
    judul: "Poster Pentas Seni Riuh",
    jenis: "Poster",
    waktu: "Kelas 11, 2026",
    kalimat: "Poster pentas seni yang hurufnya saya buat seramai acaranya.",
    gambar: {
      src: "/karya/poster.svg",
      lebar: 900,
      tinggi: 1260,
      alt: "Poster oranye dengan kata RIUH dari garis-garis sejajar, di bawahnya siluet penonton mengangkat tangan",
    },
    warnaLatar: "#5A1726",
    tugas:
      "Panitia pentas seni minta satu poster untuk ditempel di mading, gerbang, dan dikirim ke grup kelas. Syaratnya cuma dua: nama acaranya harus terbaca dari seberang lapangan, dan jangan pakai gambar mikrofon lagi.",
    pengerjaan: "sendiri",
    keteranganPengerjaan: "Saya mendesain sendiri, lalu panitia acara memeriksa isinya.",
    peran: ["Mencari ide dan membuat sketsa", "Menggambar huruf", "Menyiapkan file cetak A3 dan versi untuk grup kelas"],
    alat: ["Pensil", "Inkscape"],
    proses: [
      {
        judul: "Tiga sketsa kecil",
        isi: "Dua sketsa pertama bergambar panggung dan gelombang suara. Rapi, tapi bisa dipakai acara apa saja. Di sketsa ketiga saya membuang gambarnya dan membiarkan hurufnya yang ribut.",
        gambar: {
          src: "/proses/poster-sketsa.svg",
          lebar: 1200,
          tinggi: 900,
          alt: "Tiga sketsa pensil poster: panggung, lingkaran suara, dan huruf RIUH bergaris yang ditandai sebagai pilihan",
        },
      },
      {
        judul: "Menggambar RIUH dari garis",
        isi: "Setiap huruf dibuat dari enam garis yang ditumpuk dari tebal ke tipis. Jarak garisnya saya samakan dengan tebal garisnya, supaya tetap terbaca waktu poster dilihat dari jauh.",
      },
      {
        judul: "Uji tempel",
        isi: "Saya cetak hitam putih, tempel di gerbang, lalu lihat dari seberang jalan. Keterangan waktu dan tempat ternyata hilang, jadi saya beri kotak gelap di bagian bawah.",
      },
    ],
    pelajaran:
      "Poster dilihat sambil lewat, bukan dibaca. Sekarang saya selalu mencetak percobaan dan menempelnya di tempat asli sebelum bilang selesai.",
  },
  {
    slug: "buku-tahunan",
    judul: "Buku Tahunan Sampai Ketemu Lagi",
    jenis: "Buku",
    waktu: "Kelas 11, 2026",
    kalimat: "Satu jendela untuk satu teman, dan satu lagi dikosongkan untuk pemilik bukunya.",
    gambar: {
      src: "/karya/buku-tahunan.svg",
      lebar: 864,
      tinggi: 1150,
      alt: "Buku bersampul kain hijau dengan 24 potret teman dalam jendela lengkung dan satu jendela kosong bertuliskan kamu",
    },
    warnaLatar: "#D5E6D8",
    tugas:
      "Kakak kelas 12 ingin buku tahunan yang sampulnya bukan foto gedung sekolah. Tim buku tahunan minta saya membuat sampul dan pembuka tiap bab.",
    pengerjaan: "kelompok",
    keteranganPengerjaan: "Tim enam orang: dua fotografer, dua penulis, satu penata halaman, dan saya.",
    peran: ["Mengusulkan ide sampul", "Menggambar 24 potret", "Menulis judul dengan huruf berkait", "Menggambar pembuka lima bab"],
    alat: ["Pensil", "Inkscape", "Scribus"],
    proses: [
      {
        judul: "Dari jendela kelas",
        isi: "Idenya datang waktu melihat gedung kelas dari lapangan: tiap jendela ada orangnya. Saya buat kisi lima kali lima dan mengisi tiap jendela dengan satu teman.",
        gambar: {
          src: "/proses/buku-sketsa.svg",
          lebar: 1200,
          tinggi: 900,
          alt: "Sketsa sampul buku dengan kisi jendela dan percobaan bentuk rambut, kacamata, serta kerudung",
        },
      },
      {
        judul: "Tujuh bentuk, banyak orang",
        isi: "Kalau tiap wajah digambar dari nol, tidak akan selesai. Saya membuat tujuh bentuk rambut dan kerudung, lalu mengganti warna kulit, baju, dan latarnya supaya tidak ada dua jendela yang sama.",
      },
      {
        judul: "Satu jendela kosong",
        isi: "Pada percobaan cetak pertama ada satu potret yang belum jadi. Tim malah suka, karena pemilik buku bisa menempel fotonya sendiri. Kami pertahankan dan beri tulisan \"kamu\".",
      },
    ],
    pelajaran:
      "Bekerja berenam berarti file saya dibuka orang lain. Saya belajar memberi nama lapisan dengan jelas dan menepati tanggal, karena penata halaman menunggu saya.",
  },
  {
    slug: "majalah-jeda",
    judul: "Majalah Sekolah Jeda",
    jenis: "Majalah",
    waktu: "Kelas 11, 2025",
    kalimat: "Edisi tentang lima belas menit paling sibuk di sekolah: istirahat pertama di kantin.",
    gambar: {
      src: "/karya/majalah.svg",
      lebar: 940,
      tinggi: 1130,
      alt: "Sampul majalah Jeda dengan ilustrasi semangkuk mi bakso dilihat dari atas dan judul Jam 9.40",
    },
    warnaLatar: "#C9D7FF",
    tugas:
      "Majalah Jeda terbit dua kali setahun. Untuk edisi 14, redaksi memilih tema kantin dan minta tampilan yang membuat orang mau membukanya, bukan cuma membawanya pulang.",
    pengerjaan: "kelompok",
    keteranganPengerjaan: "Redaksi delapan orang. Saya memegang tampilan bersama satu adik kelas.",
    peran: ["Menggambar sampul", "Menentukan huruf dan kisi halaman", "Menata 16 dari 32 halaman"],
    alat: ["Kamera HP", "Krita", "Scribus"],
    proses: [
      {
        judul: "Naik ke kursi kantin",
        isi: "Saya memotret mangkuk dari atas kursi, lalu menggambar ulang. Isi mangkuknya saya kurangi: bakso tiga, mi, sawi, pangsit. Sambal di pinggir saja supaya tidak merebut perhatian.",
        gambar: {
          src: "/proses/majalah-sketsa.svg",
          lebar: 1200,
          tinggi: 900,
          alt: "Halaman buku tulis berisi sketsa sampul Jeda, daftar isi mangkuk, dan rancangan halaman 8 dan 9",
        },
      },
      {
        judul: "Satu ukuran kisi",
        isi: "Edisi sebelumnya tiap halaman punya gaya sendiri. Saya membuat kisi enam kolom dan dua jenis huruf saja, lalu menulis aturannya di satu lembar untuk adik kelas.",
      },
      {
        judul: "Kutipan jadi gambar",
        isi: "Halaman 8 tidak punya foto yang bagus. Kalimat penjual bakso, \"Yang antre duluan siapa?\", kami cetak sebesar halaman. Itu jadi halaman yang paling sering difoto teman-teman.",
      },
    ],
    pelajaran:
      "Aturan yang sederhana membuat kerja tim lebih cepat. Saya juga belajar melepas halaman yang saya suka kalau tulisannya memang butuh tempat lebih.",
  },
  {
    slug: "kaus-angkatan",
    judul: "Kaus Satu Angkot, Satu Angkatan",
    jenis: "Kaus",
    waktu: "Kelas 12, 2026",
    kalimat: "Kaus angkatan dengan dua warna sablon, supaya semua orang sanggup ikut patungan.",
    gambar: {
      src: "/karya/kaus.svg",
      lebar: 900,
      tinggi: 1040,
      alt: "Kaus abu tua bergambar angkot kuning penuh teman, dengan tulisan Satu angkot, satu angkatan",
    },
    warnaLatar: "#FFC93C",
    tugas:
      "Angkatan kami butuh kaus untuk acara perpisahan. Pilihan desain lama selalu berupa daftar nama di punggung. Kami mau gambar yang masih enak dipakai setelah lulus.",
    pengerjaan: "kelompok",
    keteranganPengerjaan: "Bertiga: saya menggambar, Raka mengurus pesanan, Dinda mencari tempat sablon.",
    peran: ["Mengumpulkan ide lewat polling kelas", "Menggambar desain", "Memisahkan warna untuk sablon"],
    alat: ["Pensil", "Inkscape"],
    proses: [
      {
        judul: "Kenapa angkot",
        isi: "Di polling, jawaban yang paling sering muncul bukan soal kelas, tapi soal pulang bareng naik angkot. Jadi angkotnya saya isi penuh, sampai ada yang di atap bawa gitar.",
        gambar: {
          src: "/proses/kaus-sketsa.svg",
          lebar: 1200,
          tinggi: 900,
          alt: "Sketsa kaus dengan area sablon 24 sentimeter dan gambar angkot berisi teman-teman",
        },
      },
      {
        judul: "Dibatasi dua warna",
        isi: "Tiap warna sablon menambah biaya. Saya memakai kuning dan krem saja, lalu membiarkan warna kain mengisi bagian gelap seperti jendela dan mata.",
      },
      {
        judul: "Contoh pertama terlalu tipis",
        isi: "Di contoh pertama garis pintu dan senyum orangnya hilang. Saya menebalkan semua garis dan mencoba lagi sebelum pesanan naik cetak.",
      },
    ],
    pelajaran:
      "Batas biaya ternyata membantu. Kalau warnanya bebas, gambarnya mungkin lebih ramai tapi tidak lebih bagus.",
  },
  {
    slug: "kemasan-keripik",
    judul: "Kemasan Keripik Kres!",
    jenis: "Kemasan",
    waktu: "Kelas 11, 2025",
    kalimat: "Kemasan keripik singkong untuk tugas kewirausahaan, dengan nama yang terbaca dari dua meter.",
    gambar: {
      src: "/karya/keripik.svg",
      lebar: 800,
      tinggi: 1140,
      alt: "Kemasan keripik merah muda dengan tulisan Kres besar, ledakan kuning, dan tokoh singkong yang melambai",
    },
    warnaLatar: "#FFD3E0",
    tugas:
      "Tugas mata pelajaran kewirausahaan: membuat produk, menghitung modal, lalu menjualnya di bazar sekolah. Kelompok kami membuat keripik singkong balado.",
    pengerjaan: "kelompok",
    keteranganPengerjaan: "Berempat, dari menggoreng sampai menjaga meja bazar.",
    peran: ["Memberi nama produk", "Mendesain kemasan", "Ikut menggoreng dan berjualan"],
    alat: ["Pensil", "Inkscape", "Printer stiker"],
    proses: [
      {
        judul: "Lihat rak warung dulu",
        isi: "Saya memotret rak camilan di warung dekat sekolah. Dari dua meter, yang terbaca hanya nama yang besar dan pendek. Karena itu namanya Kres!, bukan nama yang panjang.",
        gambar: {
          src: "/proses/keripik-sketsa.svg",
          lebar: 1200,
          tinggi: 900,
          alt: "Sketsa kemasan dengan tiga percobaan ukuran tulisan Kres dan tokoh singkong",
        },
      },
      {
        judul: "Singkong yang kaget",
        isi: "Awalnya tokohnya cabai, tapi banyak merek sudah memakai cabai. Singkong yang kaget oleh sambalnya sendiri lebih lucu dan menjelaskan isinya.",
      },
      {
        judul: "Ditempel satu per satu",
        isi: "Mencetak plastik langsung terlalu mahal untuk jumlah sedikit. Kami memakai plastik polos dan stiker besar di depan, jadi desainnya harus tetap bagus dengan tepi yang tidak persis lurus.",
      },
    ],
    pelajaran:
      "Tingkat pedas perlu ditulis jelas. Di hari pertama hampir semua pembeli menanyakan itu, jadi malamnya saya menambahkan gambar tiga cabai.",
  },
  {
    slug: "maskot-class-meeting",
    judul: "Jago Kok, Maskot Class Meeting",
    jenis: "Maskot",
    waktu: "Kelas 12, 2026",
    kalimat: "Ayam jago yang ekornya dari bulu kok, untuk pertandingan antarkelas.",
    gambar: {
      src: "/karya/maskot.svg",
      lebar: 980,
      tinggi: 980,
      alt: "Maskot ayam jago putih berikat kepala biru dan kaus merah bertuliskan XII, ekornya berupa bulu kok bulu tangkis",
    },
    warnaLatar: "#BDE4F4",
    tugas:
      "OSIS ingin class meeting punya wajah yang sama di spanduk, papan skor, dan stiker. Sebelumnya setiap lomba membuat gambarnya sendiri-sendiri.",
    pengerjaan: "sendiri",
    keteranganPengerjaan: "Saya menggambar sendiri, dengan masukan dari dua pengurus OSIS.",
    peran: ["Merancang tokoh", "Menggambar pose dan empat ekspresi", "Menulis panduan pemakaian satu halaman"],
    alat: ["Pensil", "Krita", "Inkscape"],
    proses: [
      {
        judul: "Mencari satu bentuk khas",
        isi: "Ayam jago gampang ditebak untuk lomba. Yang membuatnya milik kami adalah ekornya: bulu kok, karena badminton selalu jadi pertandingan yang paling ditunggu.",
        gambar: {
          src: "/proses/maskot-sketsa.svg",
          lebar: 1200,
          tinggi: 900,
          alt: "Sketsa ayam jago berekor bulu kok dan empat ekspresi: biasa, mau tanding, menang, dan kalah tipis",
        },
      },
      {
        judul: "Garis tebal untuk segala ukuran",
        isi: "Maskot ini dipakai di spanduk tiga meter dan stiker tiga sentimeter. Saya menebalkan garis luar dan membuang detail yang hilang waktu dikecilkan.",
      },
      {
        judul: "Boleh kalah juga",
        isi: "Empat ekspresinya termasuk \"kalah tipis\". Itu dipakai di papan skor, dan ternyata lebih sering diminta daripada yang menang.",
      },
    ],
    pelajaran:
      "Orang memakai gambar saya dengan cara yang tidak saya duga, misalnya dipipihkan supaya muat. Panduan satu halaman ternyata sama pentingnya dengan gambarnya.",
  },
];

export const teksKaryaLama = {
  catatan: "Karya contoh dari desain lama. Orang, sekolah, dan karya di halaman ini fiktif.",
  tugas: "Tugasnya apa",
  pengerjaan: "Dikerjakan",
  sendiri: "Sendiri",
  kelompok: "Berkelompok",
  peran: "Peran saya",
  alat: "Alat",
  proses: "Dari sketsa ke hasil",
  pelajaran: "Yang saya pelajari",
  berikutnya: "Karya berikutnya",
};
