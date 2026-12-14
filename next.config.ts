import type { NextConfig } from "next";

// script-src needs 'unsafe-inline' because the App Router streams its flight data in inline
// <script> tags. Everything else stays as strict as before, so the site still cannot load or
// send anything from a third-party origin.
const contentSecurityPolicy = [
  "default-src 'self'",
  "img-src 'self' data:",
  "style-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join("; ");

const pageRoutes = [
  "/privacy",
  "/voorwaarden",
  "/support",
  "/account-verwijderen",
  "/bronnen",
  "/plannen",
  "/en",
  "/en/plan",
  "/en/privacy",
  "/en/terms",
  "/en/support",
  "/en/delete-account",
  "/en/sources",
];

// The previous static server also answered /index.html and /<page>/index.html with the page.
const indexAliases = [
  "/index.html",
  ...pageRoutes.map((route) => `${route}/index.html`),
];

// Served with a short browser cache. Unknown URLs are left out on purpose so the 404 page
// keeps Next.js' default no-store, and so do the content-hashed files under /_next/static.
const shortCachePaths = [
  "/",
  ...pageRoutes,
  ...indexAliases,
  "/favicon-32.png",
  "/apple-touch-icon.png",
  "/robots.txt",
  "/sitemap.xml",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Next.js' own trailing-slash redirect is a 308 without the headers below, so the redirect
  // is declared explicitly to keep the original 301 with the security headers.
  skipTrailingSlashRedirect: true,
  experimental: {
    // Both language sections are root layouts, so unmatched URLs need a global 404 page.
    globalNotFound: true,
  },
  async redirects() {
    return [{ source: "/:path+/", destination: "/:path+", statusCode: 301 }];
  },
  async rewrites() {
    return indexAliases.map((source) => ({
      source,
      destination: source.slice(0, -"/index.html".length) || "/",
    }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value:
              "geolocation=(), camera=(), microphone=(), interest-cohort=()",
          },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
      ...shortCachePaths.map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=300" }],
      })),
      {
        source: "/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
      },
      {
        source: "/sitemap.xml",
        headers: [
          { key: "Content-Type", value: "application/xml; charset=utf-8" },
        ],
      },
    ];
  },
};

export default nextConfig;
