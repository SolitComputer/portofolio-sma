import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Setiap halaman jadi folder/index.html, jadi bisa disajikan server statis apa pun.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
