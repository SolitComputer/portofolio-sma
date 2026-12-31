import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Navbar } from "@/komponen/Navbar";
import { TombolCetak } from "@/komponen/TombolCetak";
import { portofolio } from "@/data/portofolio";
import { gabung, metaOg } from "@/lib/bantu";
import gaya from "./cv.module.css";

const { siswa, kontak, about, skills, projects, education, teks, situs } = portofolio;
const t = teks.halamanCv;

export const metadata: Metadata = {
  title: t.judul,
  description: situs.deskripsi,
  ...metaOg(`${t.judul} ${siswa.namaLengkap}`, situs.deskripsi, "cv", "/cv/"),
};

function Bagian({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <section className={gaya.bagian}>
      <h2>{judul}</h2>
      <div>{children}</div>
    </section>
  );
}

/** Versi web dari CV. Isinya mengikuti data, dan bisa dicetak menjadi satu lembar A4. */
export default function HalamanCv() {
  return (
    <>
      <Navbar halaman={null} />
      <main id="isi" className={gaya.meja}>
        <div className={gaya.alat}>
          <TombolCetak teks={t.simpanPdf} />
          <p>{t.petunjukPdf}</p>
        </div>

        <article className={gaya.kertas}>
          <header className={gaya.kop}>
            <h1>{siswa.namaLengkap}</h1>
            <p>{siswa.lencana}</p>
          </header>
          <p className={gaya.ringkasan}>{about.teks}</p>

          <Bagian judul={t.kontak}>
            <p>{gabung([kontak.email, kontak.whatsapp])}</p>
            <p>{gabung([kontak.linkedin, kontak.domisili])}</p>
          </Bagian>
          <Bagian judul={t.pendidikan}>
            {education.daftar.map((p) => (
              <div key={p.sekolah} className={gaya.baris}>
                <p>
                  <b>{p.sekolah}</b>
                  {p.jurusan ? `, ${p.jurusan}` : ""}
                </p>
                <p>{p.waktu}</p>
              </div>
            ))}
          </Bagian>
          <Bagian judul={t.keahlian}>
            <p>{gabung(skills.daftar.map((s) => s.nama))}</p>
          </Bagian>
          <Bagian judul={t.sifat}>
            <p>{gabung(about.sifat)}</p>
          </Bagian>
          <Bagian judul={t.proyek}>
            {projects.daftar.map((p) => (
              <p key={p.slug}>
                <b>{p.judul}</b>
                <span className="block">{p.deskripsi}</span>
              </p>
            ))}
          </Bagian>
        </article>
      </main>
    </>
  );
}
