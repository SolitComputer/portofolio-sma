import Image from "next/image";
import { portofolio } from "@/data/portofolio";
import { Gelombang } from "./Dekorasi";
import { Bagian, JudulBagian, Tombol } from "./Kecil";
import { Muncul } from "./Muncul";

export function LiniMasa() {
  return (
    <ol className="lini-masa">
      {portofolio.education.daftar.map((p) => (
        <li key={p.sekolah}>
          <div className="kartu kartu-hidup px-6 py-4 lg:px-8 lg:py-5">
            <p className="font-medium text-ungu">{p.waktu}</p>
            <p className="mt-0.5 text-[1.125rem] font-semibold text-menu">{p.sekolah}</p>
            {p.jurusan ? <p className="mt-0.5 text-[0.9375rem]">{p.jurusan}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function GambarWisuda({ className = "" }: { className?: string }) {
  const { gambar } = portofolio.education;
  return (
    <Image src={gambar.src} width={gambar.lebar} height={gambar.tinggi} alt={gambar.alt} className={`gerak-melayang h-auto ${className}`} />
  );
}

export function Pendidikan() {
  const { education, teks } = portofolio;
  return (
    <Bagian
      id="education"
      dekorasi={
        <Gelombang
          id="gelombang-education"
          sisi="kanan"
          lapis={[
            { bentuk: "belakang", warna: "peach", opasitas: 0.8 },
            { bentuk: "depan", warna: "lavender" },
          ]}
          className="h-[52%] w-[34%] max-lg:h-[26%] max-lg:w-[75%]"
        />
      }
    >
      <div className="grid items-center gap-x-8 gap-y-12 sm:max-lg:grid-cols-2 lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)_minmax(0,0.95fr)]">
        <Muncul className="sm:max-lg:col-span-2">
          <JudulBagian id="education" kepala={education} ikon="bintangGaris" />
          <p className="mt-5 max-w-[27rem] lg:text-[1.125rem] lg:leading-[1.65]">{education.teks}</p>
          <div className="mt-8">
            <Tombol href="/pendidikan/" ikon="panahKanan">
              {teks.detailPendidikan}
            </Tombol>
          </div>
        </Muncul>
        <Muncul jeda={100}>
          <LiniMasa />
        </Muncul>
        <Muncul jeda={200}>
          <GambarWisuda className="mx-auto w-[min(70vw,17rem)] sm:max-lg:w-full lg:w-[112%] lg:max-w-none" />
        </Muncul>
      </div>
    </Bagian>
  );
}
