import Image from "next/image";
import { portofolio } from "@/data/portofolio";
import { HalamanContoh, KartuContoh, metaContoh } from "@/komponen/HalamanContoh";

const { siswa, kontak, projects, about, contoh } = portofolio;
const t = contoh.instagram;

export const metadata = metaContoh(t.judul, "/contoh/instagram/");

export default function ContohInstagram() {
  const foto = [...projects.daftar.map((p) => p.gambar), about.gambar];
  return (
    <HalamanContoh nama={siswa.nama} akun={kontak.instagram} keterangan={t.bio}>
      <KartuContoh judul={t.foto}>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4">
          {foto.map((g) => (
            <li key={g.src}>
              <Image src={g.src} width={g.lebar} height={g.tinggi} alt={g.alt} loading="eager" className="aspect-square w-full rounded-[0.875rem] object-cover" />
            </li>
          ))}
        </ul>
      </KartuContoh>
    </HalamanContoh>
  );
}
