import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { karyaLama } from "@/data/karya-lama";
import { portofolio } from "@/data/portofolio";
import { warna } from "@/token/warna";

/** Gambar pratinjau tautan, dibuat saat build: /og/beranda.png, /og/cv.png, /og/nama-karya.png */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return ["beranda", "cv", ...karyaLama.map((k) => k.slug)].map((nama) => ({ nama: `${nama}.png` }));
}

export async function GET(_: Request, { params }: { params: Promise<{ nama: string }> }) {
  const nama = (await params).nama.replace(/\.png$/, "");
  const { siswa, teks } = portofolio;
  const karya = karyaLama.find((k) => k.slug === nama);
  const judul = karya?.judul ?? (nama === "cv" ? `CV ${siswa.namaLengkap}` : siswa.nama);
  const aset = join(process.cwd(), "src", "aset");
  const [fontJudul, fontIsi] = await Promise.all([
    readFile(join(aset, "DMSerifDisplay-Regular.ttf")),
    readFile(join(aset, "Inter-SemiBold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: `linear-gradient(120deg, ${warna.latarLavender}, ${warna.latarPucat} 55%, ${warna.latarPink})`,
          color: warna.judul,
        }}
      >
        <div style={{ position: "absolute", right: -120, bottom: -260, width: 620, height: 620, borderRadius: 310, background: warna.lavender }} />
        <div style={{ position: "absolute", right: 260, bottom: -300, width: 460, height: 460, borderRadius: 230, background: warna.pink }} />
        <div style={{ display: "flex", fontFamily: "Judul", fontSize: 40 }}>{teks.logo}</div>
        <div style={{ display: "flex", marginTop: 28, fontFamily: "Judul", fontSize: judul.length > 18 ? 84 : 132, lineHeight: 1.05 }}>{judul}</div>
        <div style={{ display: "flex", marginTop: 36, padding: "14px 32px", borderRadius: 40, background: warna.lencana, fontSize: 30, alignSelf: "flex-start" }}>
          {karya?.jenis ?? siswa.lencana}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Isi", data: fontIsi, weight: 600 },
        { name: "Judul", data: fontJudul, weight: 400 },
      ],
    },
  );
}
