import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Output mandiri untuk image Docker yang kecil.
  output: "standalone",
  // Izinkan akses dev dari host/port lain (mis. 127.0.0.1) agar hidrasi tidak diblok.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
};

export default nextConfig;
