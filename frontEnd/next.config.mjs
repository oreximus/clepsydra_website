/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/join", destination: "/blog", permanent: true },
      { source: "/auth/register", destination: "/auth/login", permanent: true },
    ];
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
