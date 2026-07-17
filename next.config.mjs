/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export untuk GitHub Pages
  output: "export",

  // Penting: GitHub Pages pakai subpath, contoh: https://username.github.io/nama-repo/
  // Set environment variable NEXT_PUBLIC_BASE_PATH=/nama-repo saat build
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",

  // Tambahkan trailing slash agar routing kompatibel dengan GitHub Pages
  trailingSlash: true,

  // Nonaktifkan optimasi gambar karena static export
  images: {
    unoptimized: true,
  },

  // Pengaturan Webpack untuk kompatibilitas Firebase (butuh fallback untuk module Node.js)
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },
};

export default nextConfig;
