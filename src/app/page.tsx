import { Beranda } from "@/komponen/Beranda";
import { Keahlian } from "@/komponen/Keahlian";
import { Kontak } from "@/komponen/Kontak";
import { Navbar } from "@/komponen/Navbar";
import { Pendidikan } from "@/komponen/Pendidikan";
import { Proyek } from "@/komponen/Proyek";
import { Tentang } from "@/komponen/Tentang";

export default function Halaman() {
  return (
    <>
      <Navbar />
      <main id="isi" className="overflow-x-clip">
        <Beranda />
        <Tentang />
        <Keahlian />
        <Proyek />
        <Pendidikan />
        <Kontak />
      </main>
    </>
  );
}
