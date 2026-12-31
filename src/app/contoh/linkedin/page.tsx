import { portofolio } from "@/data/portofolio";
import { HalamanContoh, KartuContoh, metaContoh } from "@/komponen/HalamanContoh";

const { siswa, about, education, skills, contoh } = portofolio;
const t = contoh.linkedin;

export const metadata = metaContoh(t.judul, "/contoh/linkedin/");

export default function ContohLinkedin() {
  return (
    <HalamanContoh nama={siswa.namaLengkap} keterangan={t.keterangan}>
      <KartuContoh judul={t.ringkasan}>
        <p>{about.teks}</p>
      </KartuContoh>
      <KartuContoh judul={t.pendidikan}>
        <ul className="space-y-4">
          {education.daftar.map((p) => (
            <li key={p.sekolah}>
              <p className="text-[0.9375rem] font-medium text-ungu">{p.waktu}</p>
              <p className="font-semibold text-menu">{p.sekolah}</p>
              {p.jurusan ? <p className="text-[0.9375rem]">{p.jurusan}</p> : null}
            </li>
          ))}
        </ul>
      </KartuContoh>
      <KartuContoh judul={t.keahlian}>
        <ul className="flex flex-wrap gap-2.5">
          {skills.daftar.map((s) => (
            <li key={s.nama} className="rounded-full bg-lencana px-4 py-1.5 text-[0.9375rem] text-judul">
              {s.nama}
            </li>
          ))}
        </ul>
      </KartuContoh>
    </HalamanContoh>
  );
}
