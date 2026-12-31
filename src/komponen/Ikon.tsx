import type { ReactNode } from "react";

/** Ikon garis memakai stroke, ikon isi memakai fill. Semuanya mengikuti warna teks. */
const garis = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const BINTANG = "M12 0c.9 7.2 4.4 11.1 12 12-7.6.9-11.1 4.8-12 12C11.1 16.8 7.6 12.9 0 12 7.6 11.1 11.1 7.2 12 0z";
const HATI = "M12 20.5C5.5 15.6 2.5 12.2 2.5 8.3 2.5 5.4 4.7 3.5 7.1 3.5c2 0 3.8 1.1 4.9 3.1 1.1-2 2.9-3.1 4.9-3.1 2.4 0 4.6 1.9 4.6 4.8 0 3.9-3 7.3-9.5 12.2z";

const ikon = {
  bintang: <path fill="currentColor" d={BINTANG} />,
  /** Bintang logo: ada titik terang di tengah */
  bintangLogo: (
    <>
      <path fill="currentColor" d={BINTANG} />
      <path fill="var(--warna-aksen)" d="M12 7.5c.3 2.9 1.6 4.2 4.5 4.5-2.9.3-4.2 1.6-4.5 4.5-.3-2.9-1.6-4.2-4.5-4.5 2.9-.3 4.2-1.6 4.5-4.5z" />
    </>
  ),
  bintangGaris: <path {...garis} strokeWidth={1.3} d="M12 1.5c.9 6.3 3.9 9.6 10.5 10.5-6.6.9-9.6 4.2-10.5 10.5C11.1 16.2 8.1 12.9 1.5 12 8.1 11.1 11.1 7.8 12 1.5z" />,
  hati: <path fill="currentColor" d={HATI} />,
  hatiGaris: <path {...garis} strokeWidth={1.3} d={HATI} />,
  pesawat: <path {...garis} d="M21 3 3 10.5l6.5 3L21 3zM21 3l-4 16.5-5.2-4.7M9.5 13.5V20l3-4.3" />,
  unduh: <path {...garis} d="M12 3.5v11m-4.5-4.2 4.5 4.5 4.5-4.5M4 16v4.5h16V16" />,
  panahKanan: <path {...garis} d="M4 12h16m-6-6 6 6-6 6" />,
  panahKiri: <path {...garis} d="M20 12H4m6-6-6 6 6 6" />,
  panahBawah: <path {...garis} d="M12 4v16m-6-6 6 6 6-6" />,
  menu: <path {...garis} d="M4 7h16M4 12h16M4 17h16" />,
  tutup: <path {...garis} d="M6 6l12 12M18 6 6 18" />,
  centang: <path {...garis} strokeWidth={3} d="m6.5 12.5 3.8 3.7 7.2-8" />,
  kutip: (
    <path
      fill="currentColor"
      d="M10.8 5.2C5.7 5.6 2 8.7 2 13.6 2 16.9 4 19 6.6 19c2.4 0 4.2-1.7 4.2-4 0-2.2-1.6-3.8-3.7-3.8h-.6c.4-1.7 2-3 4.3-3.5zM21.8 5.2C16.7 5.6 13 8.7 13 13.6c0 3.3 2 5.4 4.6 5.4 2.4 0 4.2-1.7 4.2-4 0-2.2-1.6-3.8-3.7-3.8h-.6c.4-1.7 2-3 4.3-3.5z"
    />
  ),

  instagram: (
    <>
      <rect {...garis} strokeWidth={2.2} x="3" y="3" width="18" height="18" rx="5" />
      <circle {...garis} strokeWidth={2.2} cx="12" cy="12" r="4" />
      <circle fill="currentColor" cx="17" cy="7" r="1.3" />
    </>
  ),
  linkedin: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M5 2h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3zm.7 7.8v8.5h2.7V9.8zM7.05 5.6a1.55 1.55 0 1 0 0 3.1 1.55 1.55 0 0 0 0-3.1zM10.1 9.8v8.5h2.7v-4.5c0-1.3.6-2 1.6-2s1.5.7 1.5 2v4.5h2.7v-5c0-2.5-1.3-3.8-3.2-3.8-1.2 0-2.1.5-2.6 1.4V9.8z"
    />
  ),
  email: (
    <>
      <rect fill="currentColor" x="1.5" y="4" width="21" height="16" rx="3" />
      <path fill="none" stroke="var(--warna-kartu)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="m5 8 7 5.5L19 8" />
    </>
  ),
  whatsapp: (
    <path
      fill="currentColor"
      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"
    />
  ),
  pin: <path fill="currentColor" fillRule="evenodd" d="M12 1.5a8 8 0 0 0-8 8c0 5.6 6.1 11.4 8 13 1.9-1.6 8-7.4 8-13a8 8 0 0 0-8-8zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />,

  orang: <path fill="currentColor" d="M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM2.5 22c0-5 3.7-8 9.5-8s9.5 3 9.5 8z" />,
  toga: (
    <>
      <path fill="currentColor" d="M12 3 .5 8.5 12 14l9.5-4.5V16h1.6V8.5z" />
      <path fill="currentColor" d="M5 12.3V17c0 1.7 3 3.5 7 3.5s7-1.8 7-3.5v-4.7l-7 3.3z" />
    </>
  ),

  /** Warnanya sengaja oranye-merah, tidak mengikuti teks */
  office: (
    <>
      <path fill="#B7253C" d="M3 5.5 13.5 1.5V6L7.5 7.6v8.2L3 17.8z" />
      <path fill="#D8432F" d="M3 17.8 7.5 16l6 1.2v5.3z" />
      <path fill="#EE8A32" d="M13.5 1.5 21 4v16l-7.5 2.5z" />
    </>
  ),
  palet: (
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M12 1.5C6 1.5 1.2 6 1.2 11.8S6 22.5 11.5 22.5c1.7 0 2.6-1 2.6-2.3 0-1.5-1.2-2-1.2-3.3 0-1.2 1-2 2.3-2h3c2.8 0 4.7-1.9 4.7-4.7C22.9 5 18 1.5 12 1.5zM6 10.4a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zm2.7-5a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zm5.6-1a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4zm4.4 3.9a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4z"
    />
  ),
  chat: (
    <>
      <path fill="var(--warna-aksen)" opacity=".75" d="M18.8 8.3h.7a3.5 3.5 0 0 1 3.5 3.5v3.7a3.5 3.5 0 0 1-2 3.2V22l-3.6-3h-4a3.5 3.5 0 0 1-3.2-2h4.6a4 4 0 0 0 4-4z" />
      <path fill="currentColor" fillRule="evenodd" d="M4.5 2.5h9.7a3.5 3.5 0 0 1 3.5 3.5v5.5a3.5 3.5 0 0 1-3.5 3.5H8.3l-4 3.5V15A3.5 3.5 0 0 1 1 11.5V6a3.5 3.5 0 0 1 3.5-3.5zm1 5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zm3.9 0a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zm3.9 0a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z" />
    </>
  ),
  tim: (
    <>
      <g fill="var(--warna-aksen)">
        <circle cx="4.7" cy="8.3" r="2.7" />
        <circle cx="19.3" cy="8.3" r="2.7" />
        <path d="M0 18.5c0-4 1.7-6.5 5-6.5 1 0 1.7.2 2.3.6-1.6 1.4-2.3 3.3-2.3 5.9zM24 18.5c0-4-1.7-6.5-5-6.5-1 0-1.7.2-2.3.6 1.6 1.4 2.3 3.3 2.3 5.9z" />
      </g>
      <circle fill="currentColor" cx="12" cy="7" r="3.7" />
      <path fill="currentColor" d="M5.8 19.5c0-5 2-7.7 6.2-7.7s6.2 2.7 6.2 7.7z" />
    </>
  ),
  lampu: (
    <>
      <path {...garis} strokeWidth={2} d="M8.7 17.2c0-2.4-3.2-3.7-3.2-8a6.5 6.5 0 0 1 13 0c0 4.3-3.2 5.6-3.2 8zM12 17V11m-2-1.5 2 1.5 2-1.5" />
      <path fill="currentColor" d="M8.7 18.7h6.6v1.3a2 2 0 0 1-1.3 1.9c-.3 1-1 1.6-2 1.6s-1.7-.6-2-1.6A2 2 0 0 1 8.7 20z" />
    </>
  ),
  jam: (
    <>
      <circle {...garis} strokeWidth={2.5} cx="12" cy="12" r="9.8" />
      <path {...garis} strokeWidth={2.2} d="M12 6.5V12l3.7 2.5" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type NamaIkon = keyof typeof ikon;

export function Ikon({ nama, className = "size-5" }: { nama: NamaIkon; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden="true" focusable="false">
      {ikon[nama]}
    </svg>
  );
}
