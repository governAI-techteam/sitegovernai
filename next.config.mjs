import nextConstants from 'next/constants.js';

const { PHASE_DEVELOPMENT_SERVER } = nextConstants;

/** @type {(phase: string) => import('next').NextConfig} */
export default function nextConfig(phase) {
  return {
    /* ── Static export for Netlify deployment (omitted during `next dev` so unknown
     *    dynamic slugs invoke `notFound()` / HTTP 404 instead of Next dev server's
     *    missing-`generateStaticParams` HTTP 500 error) ── */
    ...(phase !== PHASE_DEVELOPMENT_SERVER ? { output: 'export' } : {}),

    /* ── URL consistency ── */
    trailingSlash: true,

    /* ── Remove X-Powered-By header (information leakage) ── */
    poweredByHeader: false,

    /* ── Image optimization ── */
    images: {
      formats: ['image/webp'],
      unoptimized: true,
    },
  };
}
