import { portofolio } from "@/data/portofolio";
import { tabBaru } from "@/lib/bantu";
import { KupuKupu, Orbit } from "./Dekorasi";
import { Ikon } from "./Ikon";
import { Bagian, BingkaiLengkung, Tombol } from "./Kecil";

/** Bentuk pink ke lavender di tepi kanan layar */
function BentukKanan() {
  return (
    <svg
      viewBox="0 0 500 700"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pudar-bawah pointer-events-none absolute -bottom-24 right-0 h-[78%] w-[36%] max-lg:h-[46%] max-lg:w-[60%]"
    >
      <defs>
        <linearGradient id="bentuk-home" x1=".9" y1="0" x2=".5" y2="1">
          <stop stopColor="#FCC9E8" />
          <stop offset=".42" stopColor="#EFCDF5" />
          <stop offset="1" stopColor="#C9B7EE" />
        </linearGradient>
      </defs>
      <path d="M504 4C420 4 330 60 312 170c-20 120 10 190-90 270C130 512 60 560 0 704h504z" fill="url(#bentuk-home)" />
    </svg>
  );
}

export function Beranda() {
  const { siswa, home, teks, sosmed, cv } = portofolio;
  return (
    <Bagian id="home" dekorasi={<BentukKanan />}>
      <div className="grid items-center gap-x-10 gap-y-16 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,1fr)]">
        <div className="masuk">
          <p className="flex items-center gap-3 font-tulis text-[1.75rem] leading-none text-judul lg:text-[2rem]">
            {home.sapaan}
            <span className="ml-1 flex items-center text-ungu" aria-hidden="true">
              <span className="h-px w-14 bg-ungu lg:w-16" />
              <Ikon nama="bintang" className="-ml-1 size-5 lg:size-6" />
            </span>
          </p>
          <h1 id="judul-home" className="judul mt-3 text-[clamp(3.25rem,8.2vw,7.5rem)] leading-[1.02]">
            {siswa.nama}
          </h1>
          <p className="mt-5 inline-block rounded-full border border-putih/70 bg-lencana px-5 py-2 text-[1rem] font-medium text-judul lg:text-[1.1875rem]">
            {siswa.lencana}
          </p>
          <p className="mt-6 max-w-[34rem] lg:text-[1.1875rem] lg:leading-[1.6]">
            {home.salam}
            <br />
            {home.teks}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 sm:gap-4 lg:gap-6">
            <Tombol href={cv} varian="solid" ikon="unduh" unduh={`CV ${siswa.namaLengkap}.pdf`}>
              {teks.unduhCv}
            </Tombol>
            <Tombol href="/#about" ikon="panahBawah">
              {teks.keAbout}
            </Tombol>
          </div>
          <ul className="mt-8 flex gap-5">
            {sosmed.map((s) => (
              <li key={s.nama}>
                <a
                  href={s.href}
                  aria-label={s.nama}
                  className="kartu-hidup grid size-12 place-items-center rounded-full bg-sosmed text-judul lg:size-[3.25rem]"
                  {...tabBaru(s.href)}
                >
                  <Ikon nama={s.ikon} className="size-6" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="masuk masuk-foto relative mx-auto w-[min(66vw,19rem)] lg:mr-[7%] lg:w-[min(86%,26.5rem,calc((100svh-9rem)*0.731))]">
          <span className="pudar-bawah absolute -left-[33%] top-[62%] h-[64%] w-[112%] rounded-[50%] bg-linear-150 from-peach to-pink" aria-hidden="true" />
          <Orbit className="-left-[26%] top-[27%] w-[152%] -rotate-12" />
          <KupuKupu className="-left-[34%] top-[17%] w-[20%] max-lg:-left-[24%]" />
          <BingkaiLengkung gambar={siswa.foto} utama />
          {/* Ayunan putih dari lingkaran ke kaki bingkai */}
          <svg viewBox="0 0 400 547" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
            <path d="M60 543C170 530 260 476 330 442" fill="none" stroke="#fff" strokeWidth="2" opacity=".85" />
          </svg>
          <div className="lingkaran-moto">
            <p>
              {home.moto.map((m) => (
                <span key={m} className="block">
                  {m}
                </span>
              ))}
            </p>
            <Ikon nama="hati" className="size-[1.7em] text-ungu" />
          </div>
          <Ikon nama="bintang" className="gerak-kelip absolute -bottom-[9%] -right-[8%] size-[10%] text-putih" />
        </div>
      </div>
    </Bagian>
  );
}
