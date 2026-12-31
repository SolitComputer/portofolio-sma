/**
 * Membuat public/cv.pdf dari sumber/cv.html: npm run cv
 * Memakai Edge atau Chrome yang sudah terpasang. Kalau tidak ketemu, isi variabel BROWSER,
 * atau buka sumber/cv.html di browser lalu cetak ke PDF (A4, tanpa margin, grafis latar aktif).
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const browser = [
  process.env.BROWSER,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((b) => b && existsSync(b));
if (!browser) throw new Error("Edge atau Chrome tidak ditemukan. Isi variabel BROWSER dengan alamat programnya.");

const hasil = resolve("public/cv.pdf");
const mulai = Date.now();
const profil = mkdtempSync(join(tmpdir(), "cv-"));
try {
  execFileSync(
    browser,
    [
      "--headless=new",
      "--disable-gpu",
      `--user-data-dir=${profil}`,
      "--no-pdf-header-footer",
      `--print-to-pdf=${hasil}`,
      pathToFileURL(resolve("sumber/cv.html")).href,
    ],
    { stdio: "ignore" },
  );
} finally {
  try {
    rmSync(profil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  } catch {
    // Folder sementara masih dikunci browser. Tidak memengaruhi hasil.
  }
}
if (!existsSync(hasil) || statSync(hasil).mtimeMs < mulai - 2000) throw new Error("cv.pdf gagal dibuat.");
console.log(`Selesai: ${hasil}`);
