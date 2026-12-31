import type { ReactNode } from "react";
import { portofolio } from "@/data/portofolio";
import type { IdBagian, KepalaBagian } from "@/data/tipe";
import { Gelombang } from "./Dekorasi";
import { JudulBagian, Tombol } from "./Kecil";
import { Navbar } from "./Navbar";

/** Kerangka halaman "Lihat Semua": navbar yang sama, judul, isi, dan tombol kembali */
export function HalamanDalam({ bagian, kepala, children }: { bagian: IdBagian; kepala: KepalaBagian; children: ReactNode }) {
  return (
    <>
      <Navbar halaman={bagian} />
      <main id="isi" className="halaman-dalam">
        <Gelombang
          id="gelombang-dalam"
          sisi="kanan"
          dasar
          lapis={[
            { bentuk: "belakang", warna: "pink", opasitas: 0.8 },
            { bentuk: "depan", warna: "terang" },
          ]}
          className="h-72 w-[30rem] max-w-[70%]"
        />
        <div className="wadah masuk relative z-10">
          <Tombol href={`/#${bagian}`} ikon="panahKiri" ikonDiKiri>
            {portofolio.teks.kembali}
          </Tombol>
          <div className="mt-10">
            <JudulBagian id={bagian} kepala={kepala} ikon="bintangGaris" utama />
            <p className="mt-5 max-w-[36rem] lg:text-[1.125rem]">{kepala.teks}</p>
          </div>
          <div className="mt-12">{children}</div>
        </div>
      </main>
    </>
  );
}
