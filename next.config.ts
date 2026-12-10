import type { NextConfig } from "next";

// Daftar slug produk (untuk rewrite URL lama /produk-<slug>.html).
const PRODUCT_SLUGS = ["pos", "hris", "wenata"];

const nextConfig: NextConfig = {
  // Output mandiri untuk image Docker yang kecil.
  output: "standalone",
  // Izinkan akses dev dari host/port lain (mis. 127.0.0.1) agar hidrasi tidak diblok.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  // Dukungan URL lama berekstensi .html (agar tautan lama/backlink tetap berfungsi).
  async rewrites() {
    return [
      { source: "/admin", destination: "/admin.html" },
      { source: "/layanan.html", destination: "/layanan" },
      { source: "/portofolio.html", destination: "/portofolio" },
      { source: "/tentang.html", destination: "/tentang" },
      { source: "/kontak.html", destination: "/kontak" },
      { source: "/proyek.html", destination: "/proyek" },
      ...PRODUCT_SLUGS.map((slug) => ({
        source: `/produk-${slug}.html`,
        destination: `/produk/${slug}`,
      })),
    ];
  },
};

export default nextConfig;
