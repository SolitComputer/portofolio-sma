/**
 * TOKEN FONT. Ganti font di sini.
 * Font Google diunduh saat build, lalu disajikan dari situs sendiri.
 */
import { DM_Serif_Display, Dancing_Script, Inter } from "next/font/google";

/** Judul besar, label section, dan logo */
export const fontJudul = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

/** Semua teks lain */
export const fontIsi = Inter({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-inter",
  display: "swap",
});

/** Hanya untuk "Hello, I'm" */
export const fontTulis = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  display: "swap",
});
