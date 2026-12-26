/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  trailingSlash: true,
  // Private pre-call page: a standalone file, so its approved markup is served unchanged.
  async rewrites() {
    return [{ source: "/your-call", destination: "/your-call/index.html" }];
  },
  async headers() {
    return [
      {
        source: "/your-call/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "Cache-Control", value: "no-cache" }
        ]
      },
      {
        // The booking page lives on another domain and loads these tracks and covers.
        source: "/funnel/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Cache-Control", value: "public, max-age=86400" }
        ]
      }
    ];
  },
  async redirects() {
    return [
      // Old catalogue, track and portfolio pages -> Our Work.
      { source: "/sound", destination: "/work/", permanent: true },
      { source: "/beats", destination: "/work/", permanent: true },
      { source: "/beats/:path*", destination: "/work/", permanent: true },
      { source: "/projects", destination: "/work/", permanent: true },
      { source: "/projects/:path*", destination: "/work/", permanent: true },
      { source: "/portfolio", destination: "/work/", permanent: true },
      // Sync licensing is no longer a separate page.
      { source: "/sync", destination: "/services/", permanent: true },
      // Old contact entry point -> existing inquiry form (kept until the GHL funnel is verified).
      { source: "/contact", destination: "/inquiries/", permanent: true },
      { source: "/thank-you", destination: "/", permanent: true }
    ];
  }
};

export default nextConfig;
