/**
 * Jalan otomatis setelah `npm run build`.
 *
 * Di Windows, Next.js 16.5 menulis file prefetch sebagai folder
 * (__next.cv/__PAGE__.txt), padahal browser memintanya sebagai satu nama
 * (__next.cv.__PAGE__.txt). Tanpa ini situs tetap jalan, tapi ada 404 di konsol
 * dan perpindahan halaman sedikit lebih lambat. Di Linux dan macOS tidak ada
 * folder seperti itu, jadi skrip ini tidak mengubah apa pun.
 */
import { readdir, rename, rm } from "node:fs/promises";
import { join } from "node:path";

const OUT = "out";
let jumlah = 0;

/** Pindahkan semua file di dalam folder __next.* ke atas, "/" diganti "." */
async function ratakan(folder, awalan, tujuan) {
  for (const isi of await readdir(folder, { withFileTypes: true })) {
    const nama = `${awalan}.${isi.name}`;
    if (isi.isDirectory()) await ratakan(join(folder, isi.name), nama, tujuan);
    else {
      await rename(join(folder, isi.name), join(tujuan, nama));
      jumlah++;
    }
  }
}

async function telusuri(folder) {
  for (const isi of await readdir(folder, { withFileTypes: true })) {
    if (!isi.isDirectory() || isi.name === "_next") continue;
    const jalur = join(folder, isi.name);
    if (isi.name.startsWith("__next.")) {
      await ratakan(jalur, isi.name, folder);
      await rm(jalur, { recursive: true });
    } else await telusuri(jalur);
  }
}

await telusuri(OUT);
if (jumlah > 0) console.log(`Merapikan ${jumlah} file prefetch hasil ekspor Windows.`);
