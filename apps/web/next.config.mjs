/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      { source: "/ingest/static/:path*", destination: "https://us-assets.i.posthog.com/static/:path*" },
      { source: "/ingest/array/:path*", destination: "https://us-assets.i.posthog.com/array/:path*" },
      { source: "/ingest/:path*", destination: "https://us.i.posthog.com/:path*" },
    ];
  },
  // No `output: 'standalone'` here on purpose — it's for self-hosted/Docker
  // deploys. Vercel does its own server bundling via the Build Output API
  // and ignores .next/standalone, but you still pay the file-tracing cost.
  experimental: {
    typedRoutes: false,
  },
};

export default nextConfig;
