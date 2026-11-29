
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [65, 70, 75],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "s3.165.22.217.65.sslip.io",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "s3.138.68.56.56.sslip.io",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "**.sslip.io",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "9000",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "9000",
        pathname: "/**",
      },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  serverExternalPackages: ["mongoose", "minio", "bcryptjs"],
  async redirects() {
    // FAQ page was removed; send old links to the homepage FAQ section.
    return [
      { source: "/:locale(en|ar)/faq", destination: "/:locale#faq", permanent: true },
      { source: "/faq", destination: "/en#faq", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
