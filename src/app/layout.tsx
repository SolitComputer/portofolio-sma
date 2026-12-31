import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import { portofolio } from "@/data/portofolio";
import { metaOg } from "@/lib/bantu";
import { fontIsi, fontJudul, fontTulis } from "@/token/font";
import { warna } from "@/token/warna";
import "./globals.css";

const { situs, siswa, teks } = portofolio;
const judulSitus = `${siswa.nama} | Portfolio`;

export const metadata: Metadata = {
  metadataBase: new URL(situs.url),
  title: { default: judulSitus, template: `%s | ${siswa.nama}` },
  description: situs.deskripsi,
  robots: situs.isDemo ? { index: false, follow: false } : { index: true, follow: true },
  ...metaOg(judulSitus, situs.deskripsi, "beranda", "/"),
};

export const viewport: Viewport = { themeColor: warna.latarLavender, colorScheme: "light" };

const tokenWarna = Object.fromEntries(
  Object.entries(warna).map(([nama, nilai]) => [`--warna-${nama}`, nilai]),
) as CSSProperties;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      className={`${fontJudul.variable} ${fontIsi.variable} ${fontTulis.variable}`}
      style={tokenWarna}
      data-scroll-behavior="smooth"
    >
      {/*
        Ekstensi browser bisa menambah atribut ke <body> sebelum React aktif (contoh: __processed_...="true"),
        sehingga React melaporkan hydration mismatch. Pengecualian ini hanya berlaku untuk <body> itu sendiri:
        perbedaan di elemen di dalamnya tetap dilaporkan.
      */}
      <body suppressHydrationWarning>
        <a
          href="#isi"
          className="sr-only z-[100] rounded-full bg-ungu px-5 py-3 text-putih focus:not-sr-only focus:fixed focus:left-3 focus:top-3 print:hidden"
        >
          {teks.lewatiKeIsi}
        </a>
        {children}
      </body>
    </html>
  );
}
