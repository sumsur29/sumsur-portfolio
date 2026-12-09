/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.vercel-storage.com',
      },
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
      },
    ],
  },
  // The resume page is a static file served at the site root.
  // The previous home page lives at /personal.
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', destination: '/home.html' }],
    };
  },
  experimental: {
    outputFileTracingExcludes: {
      '/photos/**': [
        './public/photos/**/*'
      ],
    },
  },
};

export default nextConfig;
