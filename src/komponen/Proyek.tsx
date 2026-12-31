import Image from "next/image";
import Link from "next/link";
import { portofolio } from "@/data/portofolio";
import type { Proyek as DataProyek } from "@/data/tipe";
import { Gelombang } from "./Dekorasi";
import { Ikon } from "./Ikon";
import { Bagian, JudulBagian, Tombol } from "./Kecil";
import { Muncul } from "./Muncul";

function KartuProyek({ proyek }: { proyek: DataProyek }) {
  return (
    <li className="kartu kartu-hidup flex flex-col p-3 pb-5">
      <Image
        src={proyek.gambar.src}
        width={proyek.gambar.lebar}
        height={proyek.gambar.tinggi}
        alt={proyek.gambar.alt}
        className="h-auto w-full rounded-[0.875rem]"
      />
      <h3 className="mt-4 px-1.5 text-[1.0625rem] font-semibold leading-snug text-menu">{proyek.judul}</h3>
      <div className="mt-2 flex grow items-end justify-between gap-3 px-1.5">
        <p className="self-start text-[0.875rem] leading-[1.7]">{proyek.deskripsi}</p>
        <Link
          href={`/proyek/#${proyek.slug}`}
          aria-label={`${portofolio.teks.lihatProyek}: ${proyek.judul}`}
          className="tombol-panah"
        >
          <Ikon nama="panahKanan" className="size-[1.125rem]" />
        </Link>
      </div>
    </li>
  );
}

export function Proyek() {
  const { projects, teks } = portofolio;
  return (
    <Bagian
      id="projects"
      dekorasi={
        <Gelombang
          id="gelombang-projects"
          sisi="kanan"
          lapis={[
            { bentuk: "belakang", warna: "lavender", opasitas: 0.6 },
            { bentuk: "depan", warna: "terang" },
          ]}
          className="h-[30%] w-[20%] max-lg:h-[12%] max-lg:w-[50%]"
        />
      }
    >
      <div className="grid items-center gap-x-9 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.15fr)]">
        <Muncul>
          <JudulBagian id="projects" kepala={projects} ikon="bintangGaris" />
          <p className="mt-5 max-w-[22rem] lg:text-[1.0625rem] lg:leading-[1.7]">{projects.teks}</p>
          <div className="mt-8">
            <Tombol href="/proyek/" ikon="panahKanan">
              {teks.semuaProyek}
            </Tombol>
          </div>
        </Muncul>
        <Muncul jeda={120}>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.daftar.map((p) => (
              <KartuProyek key={p.slug} proyek={p} />
            ))}
          </ul>
        </Muncul>
      </div>
    </Bagian>
  );
}
