import type { Metadata } from "next";
import { HalamanDalam } from "@/komponen/HalamanDalam";
import { DaftarSifat, KartuKeahlian } from "@/komponen/Kecil";
import { portofolio } from "@/data/portofolio";
import { metaOg } from "@/lib/bantu";

const { skills, about, teks } = portofolio;

export const metadata: Metadata = {
  title: skills.judul,
  description: skills.teks,
  ...metaOg(skills.judul, skills.teks, "beranda", "/keahlian/"),
};

export default function HalamanKeahlian() {
  return (
    <HalamanDalam bagian="skills" kepala={skills}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {skills.daftar.map((s) => (
          <KartuKeahlian key={s.nama} {...s} />
        ))}
      </ul>
      <h2 className="judul mt-16 text-[1.875rem]">{teks.judulSifat}</h2>
      <DaftarSifat sifat={about.sifat} className="mt-6 flex flex-wrap gap-x-10 gap-y-5" />
    </HalamanDalam>
  );
}
