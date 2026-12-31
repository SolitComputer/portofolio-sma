"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { portofolio } from "@/data/portofolio";
import type { IdBagian } from "@/data/tipe";
import { Ikon } from "./Ikon";

const { menu, teks } = portofolio;

/** Section yang sedang dibaca: yang terakhir melewati 40% tinggi layar */
function bagianTerbaca(): IdBagian {
  const sisa = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
  if (window.scrollY > 0 && sisa < 4) return menu.at(-1)?.id ?? "home";
  let hasil: IdBagian = "home";
  for (const { id } of menu) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) hasil = id;
  }
  return hasil;
}

/** `halaman` diisi di halaman dalam: menu itu aktif terus. null = tidak ada yang aktif. */
export function Navbar({ halaman }: { halaman?: IdBagian | null }) {
  const [terbaca, setTerbaca] = useState<IdBagian>("home");
  const [tergulir, setTergulir] = useState(false);
  const [terbuka, setTerbuka] = useState(false);
  const diBeranda = halaman === undefined;
  const aktif = diBeranda ? terbaca : halaman;

  useEffect(() => {
    let bingkai = 0;
    const periksa = () => {
      cancelAnimationFrame(bingkai);
      bingkai = requestAnimationFrame(() => {
        setTergulir(window.scrollY > 8);
        if (diBeranda) setTerbaca(bagianTerbaca());
      });
    };
    periksa();
    window.addEventListener("scroll", periksa, { passive: true });
    window.addEventListener("resize", periksa);
    return () => {
      cancelAnimationFrame(bingkai);
      window.removeEventListener("scroll", periksa);
      window.removeEventListener("resize", periksa);
    };
  }, [diBeranda]);

  useEffect(() => {
    if (!terbuka) return;
    const tekan = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setTerbuka(false);
      document.getElementById("tombol-menu")?.focus();
    };
    window.addEventListener("keydown", tekan);
    return () => window.removeEventListener("keydown", tekan);
  }, [terbuka]);

  const tutup = () => setTerbuka(false);
  const ajakan = (kelas: string) => (
    <Link href="/#contact" onClick={tutup} className={`tombol tombol-kecil ${aktif === "home" ? "tombol-solid" : "tombol-garis"} ${kelas}`}>
      {teks.ajakanNavbar}
      <Ikon nama="pesawat" className="size-[1.15em]" />
    </Link>
  );

  return (
    <header className="navbar print:hidden" data-tergulir={tergulir || terbuka}>
      <div className="wadah wadah-navbar flex h-16 items-center justify-between lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/#home" onClick={tutup} className="flex min-h-11 items-center gap-2.5 justify-self-start font-judul text-[1.375rem] text-judul">
          <Ikon nama="bintangLogo" className="size-7" />
          {teks.logo}
        </Link>

        <nav aria-label="Menu utama" className="hidden lg:block">
          <ul className="flex gap-6 xl:gap-9">
            {menu.map((m) => (
              <li key={m.id}>
                <Link href={`/#${m.id}`} aria-current={aktif === m.id ? "true" : undefined} className="menu">
                  {m.nama}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {ajakan("hidden justify-self-end lg:inline-flex")}

        <button
          id="tombol-menu"
          type="button"
          className="-mr-2 grid size-11 place-items-center rounded-full text-judul lg:hidden"
          aria-expanded={terbuka}
          aria-controls="menu-hp"
          aria-label={terbuka ? teks.tutupMenu : teks.bukaMenu}
          onClick={() => setTerbuka((t) => !t)}
        >
          <Ikon nama={terbuka ? "tutup" : "menu"} className="size-7" />
        </button>
      </div>

      <nav id="menu-hp" aria-label="Menu utama" hidden={!terbuka} className="wadah max-h-[calc(100svh-4rem)] overflow-y-auto pb-6 lg:hidden">
        <ul className="mb-4">
          {menu.map((m) => (
            <li key={m.id}>
              <Link href={`/#${m.id}`} onClick={tutup} aria-current={aktif === m.id ? "true" : undefined} className="menu menu-hp">
                {m.nama}
              </Link>
            </li>
          ))}
        </ul>
        {ajakan("")}
      </nav>
    </header>
  );
}
