/** Hiasan SVG. Semuanya aria-hidden dan tidak menangkap klik. */

type PropsHias = { className?: string };

const LAPIS = {
  /** Awan besar yang naik ke kanan */
  belakang: "M-4 270C4 214 46 180 100 177c14-1 26-4 46-10 10-52 54-88 100-91C264 28 316 4 404 6V270z",
  /** Awan lebih rendah di depan */
  depan: "M150 270c4-52 62-92 132-80 6-50 56-88 122-90V270z",
  /** Satu tebing bertingkat seperti di About */
  tebing: "M20 270c22-42 46-56 80-60 10-52 48-82 96-90 34-6 46-18 62-46 24-42 74-62 146-70V270z",
} as const;

const WARNA = {
  pink: ["#FDCFEA", "#E9D3FA"],
  peach: ["#FDE4F0", "#F6E1FB"],
  lavender: ["#DFCAF5", "#C9B7EE"],
  terang: ["#F8ECFC", "#D9C8F6"],
  putih: ["#FFFFFF", "#FBF4F6"],
} as const;

export type LapisGelombang = { bentuk: keyof typeof LAPIS; warna: keyof typeof WARNA; opasitas?: number };

/**
 * Gelombang di pojok bawah section. Bagian bawahnya memudar supaya
 * menyambung dengan section berikutnya, kecuali `dasar` (section terakhir).
 */
export function Gelombang({ id, sisi, lapis, dasar = false, className = "" }: {
  /** Harus unik dalam satu halaman, dipakai untuk id gradasi */
  id: string;
  sisi: "kiri" | "kanan";
  lapis: LapisGelombang[];
  dasar?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 400 266"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${sisi === "kiri" ? "left-0 -scale-x-100" : "right-0"} ${dasar ? "bottom-0" : "pudar-bawah -bottom-24"} ${className}`}
    >
      <defs>
        {lapis.map((l, i) => (
          <linearGradient key={i} id={`${id}-${i}`} x1="0.8" y1="0" x2="0.4" y2="1">
            <stop stopColor={WARNA[l.warna][0]} />
            <stop offset="1" stopColor={WARNA[l.warna][1]} />
          </linearGradient>
        ))}
      </defs>
      {lapis.map((l, i) => (
        <path
          key={i}
          d={LAPIS[l.bentuk]}
          fill={`url(#${id}-${i})`}
          opacity={l.opasitas}
          stroke="#fff"
          strokeOpacity=".55"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

/** Garis orbit elips dengan dua titik bintang kecil */
export function Orbit({ className = "" }: PropsHias) {
  return (
    <svg viewBox="0 0 400 200" aria-hidden="true" className={`pointer-events-none absolute overflow-visible text-aksen ${className}`}>
      <ellipse cx="200" cy="100" rx="198" ry="82" fill="none" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" opacity=".75" />
      <path fill="currentColor" d="M42 142c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9zM346 34c.7 4 2 5.3 6 6-4 .7-5.3 2-6 6-.7-4-2-5.3-6-6 4-.7 5.3-2 6-6z" />
    </svg>
  );
}

function SayapKanan() {
  return (
    <g fill="var(--warna-lavender)" fillOpacity=".55">
      <path d="M51 45C55 23 74 5 90 8c10 2 8 27-5 38-9 7-24 5-33 1z" />
      <path d="M52 49c12-1 28 3 30 15 2 13-11 22-20 16-7-5-10-18-10-31z" />
      <path fill="none" d="M57 42c6-11 14-19 24-23M58 54c6 4 11 9 13 16" opacity=".6" />
    </g>
  );
}

export function KupuKupu({ className = "" }: PropsHias) {
  return (
    <svg
      viewBox="0 0 100 90"
      aria-hidden="true"
      className={`gerak-melayang pointer-events-none absolute overflow-visible text-ungu ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g transform="rotate(9 50 45)">
        <g className="gerak-sayap">
          <SayapKanan />
          <g transform="matrix(-1 0 0 1 100 0)">
            <SayapKanan />
          </g>
        </g>
        <path d="M50 38c-2.5 9-2.5 22 0 32 2.5-10 2.5-23 0-32z" fill="currentColor" />
        <path d="M50 38c0-7-3-12-8-14M50 38c0-7 3-12 8-14" strokeWidth="1.8" />
      </g>
    </svg>
  );
}

/** Pesawat kertas dengan jejak putus-putus, untuk Contact */
export function PesawatKertas({ className = "" }: PropsHias) {
  return (
    <svg viewBox="0 0 290 270" aria-hidden="true" className={`pointer-events-none overflow-visible ${className}`}>
      <path
        d="M134 96C108 132 12 138 7 194c-3 40 52 50 94 41 32-7 62 2 47 28"
        fill="none"
        stroke="var(--warna-aksen)"
        strokeWidth="1.8"
        strokeDasharray="8 6"
        strokeLinecap="round"
        opacity=".8"
      />
      <g className="gerak-melayang" stroke="var(--warna-aksen)" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M239 10 101 48l38 18z" fill="#E6D8FA" />
        <path d="M239 10 139 66l3 26 13-19z" fill="#B49FDD" />
        <path d="m239 10-84 63 33 30z" fill="#D3C0F2" />
        <path d="m142 92 13-19 10 9z" fill="#C2AEE8" />
      </g>
      <path className="gerak-kelip" fill="var(--warna-lavenderTua)" d="M264 70c1.2 9 4.5 12.5 14 14-9.5 1.5-12.8 5-14 14-1.2-9-4.5-12.5-14-14 9.5-1.5 12.8-5 14-14z" />
    </svg>
  );
}
