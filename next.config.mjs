/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Enable static export for Netlify deployment
  output: 'export',
  trailingSlash: true,
  // Disable server-side features for static export
  experimental: {
    esmExternals: 'loose',
  },
}

export default nextConfig