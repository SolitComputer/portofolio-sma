import { portofolio } from "@/data/portofolio";
import { Gelombang } from "./Dekorasi";
import { Bagian, JudulBagian, KartuKeahlian, Tombol } from "./Kecil";
import { Muncul } from "./Muncul";

export function Keahlian() {
  const { skills, teks } = portofolio;
  return (
    <Bagian
      id="skills"
      dekorasi={
        <>
          <Gelombang
            id="gelombang-skills-kiri"
            sisi="kiri"
            lapis={[
              { bentuk: "belakang", warna: "lavender", opasitas: 0.75 },
              { bentuk: "depan", warna: "pink" },
            ]}
            className="h-[36%] w-[22%] max-lg:h-[12%] max-lg:w-[50%]"
          />
          <Gelombang
            id="gelombang-skills-kanan"
            sisi="kanan"
            lapis={[
              { bentuk: "belakang", warna: "putih", opasitas: 0.7 },
              { bentuk: "depan", warna: "lavender" },
            ]}
            className="h-[42%] w-[28%] max-lg:hidden"
          />
        </>
      }
    >
      <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.22fr)]">
        <Muncul>
          <JudulBagian id="skills" kepala={skills} ikon="bintangGaris" />
          <p className="mt-5 max-w-[29rem] lg:text-[1.1875rem] lg:leading-[1.65]">{skills.teks}</p>
          <div className="mt-8">
            <Tombol href="/keahlian/" ikon="panahKanan">
              {teks.semuaSkill}
            </Tombol>
          </div>
        </Muncul>
        <Muncul jeda={120}>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {skills.daftar.map((s) => (
              <KartuKeahlian key={s.nama} {...s} />
            ))}
          </ul>
        </Muncul>
      </div>
    </Bagian>
  );
}
