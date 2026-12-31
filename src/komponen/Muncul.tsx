"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Isi muncul naik perlahan saat pertama kali terlihat.
 * Yang disembunyikan hanya isi yang masih di bawah layar, dan hanya lewat JavaScript,
 * jadi tanpa JavaScript semuanya tetap terbaca.
 */
export function Muncul({ children, className = "", jeda = 0 }: { children: ReactNode; className?: string; jeda?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.dataset.muncul = "tunggu";
    const pengamat = new IntersectionObserver(
      ([entri]) => {
        if (!entri?.isIntersecting) return;
        el.dataset.muncul = "tampil";
        pengamat.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    pengamat.observe(el);
    return () => {
      pengamat.disconnect();
      delete el.dataset.muncul;
    };
  }, []);

  return (
    <div ref={ref} className={className} style={jeda ? { transitionDelay: `${jeda}ms` } : undefined}>
      {children}
    </div>
  );
}
