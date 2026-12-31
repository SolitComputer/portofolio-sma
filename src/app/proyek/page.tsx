import type { Metadata } from "next";
import Image from "next/image";
import { HalamanDalam } from "@/komponen/HalamanDalam";
import { portofolio } from "@/data/portofolio";
import { metaOg } from "@/lib/bantu";

const { projects } = portofolio;

export const metadata: Metadata = {
  title: projects.judul,
  description: projects.teks,
  ...metaOg(projects.judul, projects.teks, "beranda", "/proyek/"),
};

export default function HalamanProyek() {
  return (
    <HalamanDalam bagian="projects" kepala={projects}>
      <ul className="grid gap-8">
        {projects.daftar.map((p) => (
          <li
            key={p.slug}
            id={p.slug}
            className="kartu grid scroll-mt-24 items-center gap-x-12 gap-y-6 p-4 target:border-aksen sm:grid-cols-2 sm:p-5 lg:scroll-mt-28"
          >
            <Image
              src={p.gambar.src}
              width={p.gambar.lebar}
              height={p.gambar.tinggi}
              alt={p.gambar.alt}
              className="h-auto w-full rounded-[0.875rem]"
            />
            <div className="px-2 pb-3 sm:px-0 sm:pb-0 sm:pr-6">
              <h2 className="judul text-[clamp(1.75rem,3.2vw,2.75rem)]">{p.judul}</h2>
              <p className="mt-4 lg:text-[1.125rem]">{p.deskripsi}</p>
            </div>
          </li>
        ))}
      </ul>
    </HalamanDalam>
  );
}
