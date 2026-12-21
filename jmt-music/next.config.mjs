/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  trailingSlash: true,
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
