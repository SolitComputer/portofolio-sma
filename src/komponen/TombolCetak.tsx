"use client";

export function TombolCetak({ teks }: { teks: string }) {
  return (
    <button type="button" className="tombol tombol-solid" onClick={() => window.print()}>
      {teks}
    </button>
  );
}
