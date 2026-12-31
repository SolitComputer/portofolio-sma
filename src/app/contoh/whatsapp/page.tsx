import { portofolio } from "@/data/portofolio";
import { HalamanContoh, KartuContoh, metaContoh } from "@/komponen/HalamanContoh";

const { siswa, kontak, contoh } = portofolio;
const t = contoh.whatsapp;

export const metadata = metaContoh(t.judul, "/contoh/whatsapp/");

export default function ContohWhatsapp() {
  return (
    <HalamanContoh nama={siswa.nama} akun={kontak.whatsapp}>
      <KartuContoh judul={t.percakapan}>
        <ol className="flex flex-col gap-4">
          {t.pesan.map((p) => {
            const pemilik = p.dari === "pemilik";
            return (
              <li
                key={p.isi}
                className={`max-w-[85%] rounded-[1.125rem] px-4 py-3 text-menu sm:max-w-[70%] ${pemilik ? "self-end bg-lencana" : "self-start bg-peach"}`}
              >
                <p className="text-[0.875rem] font-semibold text-judul">{pemilik ? siswa.nama : t.pengunjung}</p>
                <p>{p.isi}</p>
              </li>
            );
          })}
        </ol>
      </KartuContoh>
    </HalamanContoh>
  );
}
