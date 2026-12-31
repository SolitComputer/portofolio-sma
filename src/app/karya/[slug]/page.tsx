import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { Navbar } from "@/komponen/Navbar";
import { karyaLama, teksKaryaLama as t } from "@/data/karya-lama";
import { adaIsi, gabung, metaOg, warnaTeks } from "@/lib/bantu";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return karyaLama.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const karya = karyaLama.find((k) => k.slug === slug);
  if (!karya) return {};
  return {
    title: karya.judul,
    description: karya.kalimat,
    // Isinya fiktif, jadi jangan pernah muncul di mesin pencari
    robots: { index: false, follow: false },
    ...metaOg(karya.judul, karya.kalimat, karya.slug, `/karya/${karya.slug}/`),
  };
}

export default async function HalamanKarya({ params }: Props) {
  const { slug } = await params;
  const semua = karyaLama;
  const urutan = semua.findIndex((k) => k.slug === slug);
  const karya = semua[urutan];
  if (!karya) notFound();
  const berikutnya = semua.length > 1 ? semua[(urutan + 1) % semua.length] : undefined;
  // Gambar hasil menempati kolom kanan di samping tahap yang tidak punya gambar sendiri
  const tahapBergambar = karya.proses?.filter((p) => p.gambar).length ?? 0;
  const tahapTeks = (karya.proses?.length ?? 0) - tahapBergambar;
  const barisHasil = tahapTeks > 0 ? `${tahapBergambar + 1} / span ${tahapTeks}` : "auto";

  return (
    <>
      <Navbar halaman="projects" />
      <main id="isi">
        <article>
          <header style={{ backgroundColor: karya.warnaLatar, color: warnaTeks(karya.warnaLatar) }}>
            <div className="wadah grid items-center gap-x-16 gap-y-10 pb-12 pt-24 lg:min-h-svh lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:pb-14 lg:pt-28">
              <div>
                <h1 className="judul text-[clamp(2.25rem,5.4vw,5rem)]">{karya.judul}</h1>
                <p className="mt-6 max-w-[34rem] text-[clamp(1.1875rem,1.7vw,1.5rem)] font-medium leading-[1.4]">{karya.kalimat}</p>
                <p className="mt-6">{gabung([karya.jenis, karya.waktu])}</p>
              </div>
              <Image
                src={karya.gambar.src}
                width={karya.gambar.lebar}
                height={karya.gambar.tinggi}
                alt={karya.gambar.alt}
                preload
                className="mx-auto h-auto max-h-[78svh] w-auto max-w-full"
              />
            </div>
          </header>

          <div className="wadah grid gap-x-20 gap-y-12 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:py-24">
            <div>
              <h2 className="judul text-[clamp(1.75rem,3vw,2.5rem)]">{t.tugas}</h2>
              <p className="mt-5 max-w-[44rem] text-[clamp(1.1875rem,1.7vw,1.4375rem)] leading-[1.5]">{karya.tugas}</p>
            </div>
            <dl className="space-y-6 lg:border-l lg:border-aksen lg:pl-8">
              <div>
                <dt className="text-ungu">{t.pengerjaan}</dt>
                <dd>
                  <span className="text-[1.1875rem] font-semibold">{karya.pengerjaan === "sendiri" ? t.sendiri : t.kelompok}</span>
                  {karya.keteranganPengerjaan ? <span className="block">{karya.keteranganPengerjaan}</span> : null}
                </dd>
              </div>
              {adaIsi(karya.peran) ? (
                <div>
                  <dt className="text-ungu">{t.peran}</dt>
                  <dd>
                    <ul className="space-y-1 font-medium">
                      {karya.peran.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ) : null}
              {adaIsi(karya.alat) ? (
                <div>
                  <dt className="text-ungu">{t.alat}</dt>
                  <dd className="font-medium">{karya.alat.join(", ")}</dd>
                </div>
              ) : null}
            </dl>
          </div>

          {adaIsi(karya.proses) ? (
            <section className="wadah pb-16 lg:pb-24">
              <h2 className="judul text-[clamp(1.75rem,3vw,2.5rem)]">{t.proses}</h2>
              <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <ol className="contents">
                {karya.proses.map((p) => (
                  <li key={p.judul} className={p.gambar ? "grid items-center gap-x-16 gap-y-6 lg:col-span-2 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : "lg:col-start-1"}>
                    {p.gambar ? (
                      <Image
                        src={p.gambar.src}
                        width={p.gambar.lebar}
                        height={p.gambar.tinggi}
                        alt={p.gambar.alt}
                        className="h-auto w-full rounded-2xl border border-putih"
                      />
                    ) : null}
                    <div className="max-w-[36rem]">
                      <h3 className="text-[1.375rem] font-semibold leading-snug">{p.judul}</h3>
                      <p className="mt-2">{p.isi}</p>
                    </div>
                  </li>
                ))}
              </ol>
              {/* Hasil akhir dari dekat, menutup cerita prosesnya */}
              <div
                className="relative min-h-72 overflow-hidden rounded-2xl sm:min-h-96 lg:col-start-2 lg:[grid-row:var(--baris)]"
                style={{ backgroundColor: karya.warnaLatar, "--baris": barisHasil } as CSSProperties}
              >
                <Image
                  src={karya.gambar.src}
                  width={karya.gambar.lebar}
                  height={karya.gambar.tinggi}
                  alt=""
                  className="absolute left-1/2 top-1/2 h-auto w-[88%] max-w-none -translate-x-1/2 -translate-y-1/2"
                />
              </div>
              </div>
            </section>
          ) : null}

          {karya.pelajaran ? (
            <section className="bg-lavender/30">
              <div className="wadah grid gap-x-16 gap-y-5 py-16 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:py-20">
                <h2 className="judul text-[clamp(1.75rem,3vw,2.5rem)]">{t.pelajaran}</h2>
                <p className="max-w-[44rem] text-[clamp(1.25rem,2vw,1.625rem)] font-medium leading-[1.45]">{karya.pelajaran}</p>
              </div>
            </section>
          ) : null}
        </article>

        {berikutnya ? (
          <Link
            href={`/karya/${berikutnya.slug}/`}
            className="group block focus-visible:-outline-offset-8"
            style={{ backgroundColor: berikutnya.warnaLatar, color: warnaTeks(berikutnya.warnaLatar) }}
          >
            <span className="wadah grid grid-cols-[minmax(0,1fr)_auto] items-center gap-8 py-12">
              <span>
                <span className="block text-[1.125rem] font-semibold">{t.berikutnya}</span>
                <span className="judul mt-2 block text-[clamp(1.625rem,4vw,3.5rem)] underline-offset-[0.15em] group-hover:underline">
                  {berikutnya.judul}
                </span>
              </span>
              <Image
                src={berikutnya.gambar.src}
                width={berikutnya.gambar.lebar}
                height={berikutnya.gambar.tinggi}
                alt=""
                loading="eager"
                className="h-auto max-h-44 w-auto max-w-[28vw] sm:max-h-56"
              />
            </span>
          </Link>
        ) : null}
      </main>
      <footer className="wadah py-8 text-center">{t.catatan}</footer>
    </>
  );
}
