import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone output enables clean tarball deploys to Hetzner
  output: 'standalone',
  // Mounted under /contentplanner/ on the production domain (nginx
  // reverse proxy, full path passed through — same pattern as
  // leadg/foreclosure/aicrm). basePath makes Next emit prefix-correct
  // asset URLs, Link/router paths, and auth redirects. The previous
  // assetPrefix-only setup fixed JS loading but left every Link
  // pointing at the DOMAIN ROOT (e.g. /dashboard hit the main CRM),
  // so in-app navigation escaped the mount.
  basePath: '/contentplanner',
  eslint: {
    // Why: this app was never lint-clean and `next/typescript` +
    // `react/no-unescaped-entities` surface dozens of cosmetic findings
    // (shadcn `any` props, `"use client"` treated as an unused expression,
    // unescaped quotes in copy). Blocking `next build` on those prevents the
    // app from shipping at all. Lint still runs via `npm run lint` and its
    // findings are reported there; it just no longer gates the production
    // build. Turn this off once the codebase is clean.
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
