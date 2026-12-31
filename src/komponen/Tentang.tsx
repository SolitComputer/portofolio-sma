import { portofolio } from "@/data/portofolio";
import { Gelombang, Orbit } from "./Dekorasi";
import { Ikon } from "./Ikon";
import { Bagian, BingkaiLengkung, DaftarSifat, JudulBagian } from "./Kecil";
import { Muncul } from "./Muncul";

export function Tentang() {
  const { about } = portofolio;
  return (
    <Bagian
      id="about"
      dekorasi={
        <Gelombang
          id="gelombang-about"
          sisi="kanan"
          lapis={[{ bentuk: "tebing", warna: "lavender" }]}
          className="h-[44%] w-[24%] max-lg:h-[22%] max-lg:w-[56%]"
        />
      }
    >
      <div className="grid items-center gap-x-8 gap-y-14 sm:max-lg:grid-cols-[minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,1.85fr)_auto_minmax(0,1fr)] xl:gap-x-12">
        <Muncul className="sm:max-lg:col-span-2">
          <JudulBagian id="about" kepala={about} ikon="hatiGaris" />
          <p className="mt-6 max-w-[35rem] lg:text-[1.125rem] lg:leading-[1.7]">{about.teks}</p>
          <dl className="mt-8 grid gap-4 sm:grid-cols-3 xl:gap-6">
            {about.info.map((i) => (
              <div key={i.label} className="kartu grid grid-cols-[auto_1fr] items-center gap-x-4 px-5 py-4 text-[0.9375rem] leading-snug text-menu sm:block sm:py-5">
                <Ikon nama={i.ikon} className="row-span-2 size-7 text-ungu sm:mb-2.5" />
                <dt className="font-medium">{i.label}</dt>
                <dd>{i.isi}</dd>
              </div>
            ))}
          </dl>
          <figure className="kartu mt-6 flex max-w-[35rem] items-start gap-5 bg-lavender/30 px-6 py-5">
            <Ikon nama="kutip" className="size-7 text-ungu" />
            <blockquote className="max-w-[27rem] italic leading-[1.65] text-judul">“{about.kutipan}”</blockquote>
          </figure>
        </Muncul>

        <Muncul jeda={100} className="border-aksen/60 sm:border-l sm:py-5 sm:pl-8 lg:mt-16 xl:pl-12">
          <DaftarSifat sifat={about.sifat} className="space-y-6 lg:space-y-8 lg:text-[1.125rem]" />
        </Muncul>

        <Muncul jeda={200}>
          <div className="relative mx-auto w-[min(56vw,14rem)] lg:w-[min(80%,17.5rem,calc((100svh-9rem)*0.48))]">
            <Orbit className="-left-[36%] top-[44%] w-[176%] -rotate-[28deg]" />
            <BingkaiLengkung gambar={about.gambar} />
            <Ikon nama="bintang" className="gerak-kelip absolute -right-[27%] top-[7%] size-[17%] text-ungu" />
            <Ikon nama="bintang" className="gerak-kelip absolute -right-[24%] bottom-[2%] size-[11%] text-putih" />
          </div>
        </Muncul>
      </div>
    </Bagian>
  );
}
