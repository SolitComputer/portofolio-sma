import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { portofolio } from "@/data/portofolio";
import { metaOg } from "@/lib/bantu";
import { Gelombang } from "./Dekorasi";
import { Tombol } from "./Kecil";

const { siswa, contoh } = portofolio;

/** Metadata halaman contoh. Selalu noindex, juga setelah situs.isDemo diubah ke false. */
export function metaContoh(judul: string, alamat: string): Metadata {
  const deskripsi = `${contoh.label} ${siswa.nama}`;
  return {
    title: judul,
    description: deskripsi,
    robots: { index: false, follow: false },
    ...metaOg(`${judul} ${siswa.nama}`, deskripsi, "beranda", alamat),
  };
}

/** Kerangka ketiga halaman /contoh/...: label, tombol kembali, foto profil, nama, lalu isi */
export function HalamanContoh({ nama, akun, keterangan, children }: {
  nama: string;
  /** Nama akun atau nomor di bawah nama */
  akun?: string;
  keterangan?: string;
  children: ReactNode;
}) {
  return (
    <main id="isi" className="halaman-dalam pt-8! lg:pt-12!">
      <Gelombang
        id="gelombang-contoh"
        sisi="kanan"
        dasar
        lapis={[
          { bentuk: "belakang", warna: "pink", opasitas: 0.8 },
          { bentuk: "depan", warna: "terang" },
        ]}
        className="h-72 w-[30rem] max-w-[70%]"
      />
      <div className="wadah masuk relative z-10 max-w-[52rem]!">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Tombol href="/" ikon="panahKiri" ikonDiKiri>
            {contoh.kembali}
          </Tombol>
          <p className="rounded-full border border-putih/70 bg-lencana px-4 py-1.5 text-[0.875rem] font-medium text-judul">{contoh.label}</p>
        </div>

        <header className="kartu mt-8 flex flex-col items-center gap-5 px-5 py-7 text-center sm:flex-row sm:gap-8 sm:px-8 sm:text-left">
          <Image
            src={siswa.foto.src}
            width={siswa.foto.lebar}
            height={siswa.foto.tinggi}
            alt={siswa.foto.alt}
            preload
            className="size-32 shrink-0 rounded-full border-4 border-putih object-cover object-[50%_15%] sm:size-36"
          />
          <div className="min-w-0">
            <h1 className="judul text-[clamp(1.875rem,7vw,2.75rem)]">{nama}</h1>
            {akun ? <p className="mt-1.5 font-medium text-ungu">{akun}</p> : null}
            {keterangan ? <p className="mt-1.5 text-menu">{keterangan}</p> : null}
          </div>
        </header>

        {children}
      </div>
    </main>
  );
}

/** Satu kartu berjudul di bawah profil */
export function KartuContoh({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <section className="kartu mt-6 px-5 py-6 sm:px-8">
      <h2 className="judul mb-4 text-[1.5rem]">{judul}</h2>
      {children}
    </section>
  );
}
