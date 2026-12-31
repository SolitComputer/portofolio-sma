import type { Metadata } from "next";
import { Tombol } from "@/komponen/Kecil";
import { Navbar } from "@/komponen/Navbar";
import { KupuKupu } from "@/komponen/Dekorasi";
import { portofolio } from "@/data/portofolio";

const t = portofolio.teks.tidakDitemukan;

export const metadata: Metadata = {
  title: t.judul,
  description: t.isi,
  robots: { index: false, follow: false },
};

export default function TidakDitemukan() {
  return (
    <>
      <Navbar halaman={null} />
      <main id="isi" className="halaman-dalam grid place-items-center text-center">
        <div className="wadah">
          <div className="relative mx-auto mb-8 h-24 w-28">
            <KupuKupu className="inset-0" />
          </div>
          <h1 className="judul text-[clamp(2.25rem,5vw,4rem)]">{t.judul}</h1>
          <p className="mx-auto mb-8 mt-4 max-w-[30rem]">{t.isi}</p>
          <Tombol href="/" varian="solid">
            {t.tombol}
          </Tombol>
        </div>
      </main>
    </>
  );
}
