/** Komponen kecil yang dipakai ulang di beberapa section */
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Gambar, IdBagian, KepalaBagian } from "@/data/tipe";
import { Ikon, type NamaIkon } from "./Ikon";

/** Satu section setinggi kira-kira satu layar, isinya di tengah */
export function Bagian({ id, dekorasi, children }: { id: IdBagian; dekorasi?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`judul-${id}`} className="bagian">
      {dekorasi}
      <div className="wadah relative z-10">{children}</div>
    </section>
  );
}

export function JudulBagian({ id, kepala, ikon, utama = false }: {
  id: string;
  kepala: KepalaBagian;
  ikon: NamaIkon;
  /** true di halaman dalam, supaya judulnya menjadi h1 */
  utama?: boolean;
}) {
  const Judul = utama ? "h1" : "h2";
  // Ikon menempel di kata terakhir, jadi tetap di tempatnya kalau judulnya jadi dua baris
  const kata = kepala.judul.split(" ");
  const akhir = kata.pop();
  return (
    <div>
      <p className="flex items-center gap-4 font-judul text-[1.1875rem] text-judul lg:text-[1.375rem]">
        {kepala.label}
        <span className="h-px w-14 bg-ungu lg:w-20" aria-hidden="true" />
      </p>
      <Judul id={`judul-${id}`} className="judul mt-2 text-[clamp(2rem,9.2vw,2.375rem)] lg:text-[clamp(2.375rem,4.1vw,3.75rem)]">
        {kata.join(" ")}{" "}
        <span className="relative inline-block">
          {akhir}
          <span className="absolute left-full top-[0.02em] ml-[0.25em] text-ungu">
            <Ikon nama={ikon} className={`size-[0.62em] ${ikon.startsWith("bintang") ? "gerak-kelip" : ""}`} />
          </span>
        </span>
      </Judul>
    </div>
  );
}

export function Tombol({ href, varian = "garis", ikon, ikonDiKiri = false, unduh, children }: {
  href: string;
  varian?: "solid" | "garis";
  ikon?: NamaIkon;
  ikonDiKiri?: boolean;
  /** Nama file saat diunduh */
  unduh?: string;
  children: ReactNode;
}) {
  const kelas = `tombol tombol-${varian}`;
  const gambar = ikon ? <Ikon nama={ikon} className="size-[1.2em]" /> : null;
  const isi = (
    <>
      {ikonDiKiri ? gambar : null}
      {children}
      {ikonDiKiri ? null : gambar}
    </>
  );
  if (unduh !== undefined || /^(mailto:|https?:)/.test(href)) {
    return (
      <a href={href} download={unduh} className={kelas}>
        {isi}
      </a>
    );
  }
  return (
    <Link href={href} className={kelas}>
      {isi}
    </Link>
  );
}

/** Foto berbingkai lengkung: atas setengah lingkaran, garis putih, lalu garis tipis ungu di luarnya */
export function BingkaiLengkung({ gambar, utama = false }: { gambar: Gambar; utama?: boolean }) {
  return (
    <div className="bingkai">
      <span className="bingkai-garis" aria-hidden="true" />
      <Image
        src={gambar.src}
        width={gambar.lebar}
        height={gambar.tinggi}
        alt={gambar.alt}
        preload={utama}
        className="bingkai-foto"
      />
    </div>
  );
}

export function KartuKeahlian({ nama, ikon }: { nama: string; ikon: NamaIkon }) {
  return (
    <li className="kartu kartu-hidup flex items-center gap-5 px-6 py-4 sm:min-h-[9.5rem] xl:min-h-[10.5rem] sm:flex-col sm:justify-center sm:gap-4 sm:px-3 sm:text-center">
      <Ikon nama={ikon} className="size-9 text-ungu sm:size-12" />
      <span className="max-w-[8.5rem] font-medium leading-snug text-menu max-sm:max-w-none">{nama}</span>
    </li>
  );
}

export function DaftarSifat({ sifat, className = "" }: { sifat: string[]; className?: string }) {
  return (
    <ul className={className}>
      {sifat.map((s) => (
        <li key={s} className="flex items-center gap-4 text-menu">
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-lavender-tua text-menu">
            <Ikon nama="centang" className="size-[1.125rem]" />
          </span>
          {s}
        </li>
      ))}
    </ul>
  );
}
