import type { NextConfig } from 'next';

const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        pathname: '/**',
      },
      // {
      //   protocol: 'https',
      //   hostname: 'images.unsplash.com',
      //   pathname: '/**',
      // },
      // {
      //   protocol: 'https',
      //   hostname: 'images.pexels.com',
      //   pathname: '/**',
      // },
      {
        protocol: 'https',
        hostname: 'plugin.datacom.vn',
        pathname: '/**',
      },
       {
        protocol: 'https',
        hostname: 'plg.datacom.vn',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '1337',
        pathname: '/**',
      },
    ],
  },
  distDir: isProd ? '.next-prod' : '.next-dev',
  async rewrites() {
    return [
      {
        source: '/media/:path*',
        destination: `${process.env.STRAPI_BASE_URL}/media/:path*`,
      },
    ];
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '55mb', 
    },
  },
    allowedDevOrigins: ['devhost.com'],
};

export default nextConfig;
