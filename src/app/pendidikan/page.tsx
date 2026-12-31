import type { Metadata } from "next";
import { HalamanDalam } from "@/komponen/HalamanDalam";
import { GambarWisuda, LiniMasa } from "@/komponen/Pendidikan";
import { portofolio } from "@/data/portofolio";
import { metaOg } from "@/lib/bantu";

const { education } = portofolio;

export const metadata: Metadata = {
  title: education.judul,
  description: education.teks,
  ...metaOg(education.judul, education.teks, "beranda", "/pendidikan/"),
};

export default function HalamanPendidikan() {
  return (
    <HalamanDalam bagian="education" kepala={education}>
      <div className="grid items-center gap-12 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <LiniMasa />
        <GambarWisuda className="mx-auto w-[min(70vw,22rem)] sm:w-[min(100%,22rem)]" />
      </div>
    </HalamanDalam>
  );
}
