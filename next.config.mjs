/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.pinimg.com" },
      { protocol: "https", hostname: "**.tumblr.com" },
      { protocol: "https", hostname: "**.media.tumblr.com" },
      { protocol: "https", hostname: "**.vercel-storage.com" },
    ],
  },
}

export default nextConfig
