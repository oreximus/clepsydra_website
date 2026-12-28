/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/join", destination: "/blog", permanent: true },
      { source: "/auth/register", destination: "/auth/login", permanent: true },
    ]
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    staleTimes: {
      static: 0,
      dynamic: 0,
    },
  },
}

export default nextConfig
