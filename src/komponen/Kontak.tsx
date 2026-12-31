import { portofolio } from "@/data/portofolio";
import { tabBaru } from "@/lib/bantu";
import { Gelombang, PesawatKertas } from "./Dekorasi";
import { Ikon, type NamaIkon } from "./Ikon";
import { Bagian, JudulBagian, Tombol } from "./Kecil";
import { Muncul } from "./Muncul";

export function Kontak() {
  const { contact, kontak, tautan, teks } = portofolio;
  const daftar: { ikon: NamaIkon; isi: string; label: string; href?: string }[] = [
    { ikon: "email", label: "Email", isi: kontak.email, href: tautan.email },
    { ikon: "whatsapp", label: "WhatsApp", isi: kontak.whatsapp, href: tautan.whatsapp },
    { ikon: "pin", label: "Domisili", isi: kontak.domisili },
    { ikon: "linkedin", label: "LinkedIn", isi: kontak.linkedin, href: tautan.linkedin },
  ];

  return (
    <Bagian
      id="contact"
      dekorasi={
        <Gelombang
          id="gelombang-contact"
          sisi="kanan"
          dasar
          lapis={[
            { bentuk: "belakang", warna: "pink" },
            { bentuk: "depan", warna: "terang" },
          ]}
          className="h-[48%] w-[29%] max-lg:h-[24%] max-lg:w-[70%]"
        />
      }
    >
      <div className="grid items-center gap-x-10 gap-y-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.05fr)_minmax(0,0.75fr)]">
        <Muncul>
          <JudulBagian id="contact" kepala={contact} ikon="bintangGaris" />
          <p className="mt-5 max-w-[27rem] lg:text-[1.125rem] lg:leading-[1.7]">{contact.teks}</p>
          <div className="mt-8">
            <Tombol href={tautan.email} varian="solid" ikon="panahKanan">
              {teks.kirimPesan}
            </Tombol>
          </div>
        </Muncul>
        <Muncul jeda={100}>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {daftar.map((d) => {
              const isi = (
                <>
                  <Ikon nama={d.ikon} className="size-7 text-ungu lg:size-8" />
                  <span className="sr-only">{d.label}: </span>
                  <span className="min-w-0">{d.isi}</span>
                </>
              );
              const kelas = "kartu flex min-h-[4.25rem] items-center gap-5 px-6 py-3 text-menu lg:max-xl:gap-4 lg:max-xl:px-5 lg:max-xl:text-[0.9375rem] xl:gap-6 xl:px-7";
              return (
                <li key={d.label}>
                  {d.href ? (
                    <a
                      href={d.href}
                      className={`${kelas} kartu-hidup`}
                      {...tabBaru(d.href)}
                    >
                      {isi}
                    </a>
                  ) : (
                    <div className={kelas}>{isi}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Muncul>
        <Muncul jeda={200}>
          <PesawatKertas className="mx-auto w-[min(52vw,13rem)] lg:-mt-24 lg:w-[96%]" />
        </Muncul>
      </div>
    </Bagian>
  );
}
