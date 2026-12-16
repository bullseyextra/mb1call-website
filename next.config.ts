import type { NextConfig } from "next";

// Framework preset is also set in vercel.json so Git deploys are not treated as
// a static "Other" project (which 404s / while still serving /public files).
const nextConfig: NextConfig = {
  // Dev server is started as localhost. Opening 127.0.0.1 otherwise blocks
  // hydration assets in Next.js 16.
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    return [
      {
        source: "/home-page/shop",
        destination: "/shop",
        permanent: true,
      },
      {
        source: "/home-page",
        destination: "/",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/privacy-policy",
        destination: "/privacy",
        permanent: true,
      },
      {
        source: "/shop/marking-paint",
        destination: "/marking-paint",
        permanent: true,
      },
      {
        source: "/shop/pin-flags",
        destination: "/pin-flags",
        permanent: true,
      },
      {
        source: "/shop/survey-stakes",
        destination: "/survey-stakes",
        permanent: true,
      },
      {
        source: "/price-list/Soppec-retail-prices-2026-June-1.pdf",
        destination: "/price-list",
        permanent: true,
      },
      {
        source: "/docs/Soppec-retail-prices-2026-June-1.pdf",
        destination: "/price-list",
        permanent: true,
      },
      {
        source: "/products/fluo-tp-hydro",
        destination: "/products/fluo-tp",
        permanent: true,
      },
      {
        source: "/products/:slug(fluo-tp-hydro-[A-Za-z0-9-]+)",
        destination: "/products/fluo-tp",
        permanent: true,
      },
      {
        source:
          "/collections/:collection/products/:slug(fluo-tp-hydro(?:-[A-Za-z0-9-]+)?)",
        destination: "/products/fluo-tp",
        permanent: true,
      },
      {
        source: "/products/zinc-matt-97",
        destination: "/products/zinc-matte-97",
        permanent: true,
      },
      {
        source: "/products/wheel-free-marking-wand",
        destination: "/accessories",
        permanent: true,
      },
      {
        source: "/products/single-wheel-pvc-wand",
        destination: "/accessories",
        permanent: true,
      },
      {
        source: "/cart",
        destination: "/order/review",
        permanent: false,
      },
      {
        source: "/checkout",
        destination: "/order",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
