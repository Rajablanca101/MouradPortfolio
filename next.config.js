/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [],
  },
  // Disable CSS HMR to prevent the removeChild error
  experimental: {
    esmExternals: false,
  },
  trailingSlash: false,
  async headers() {
    return [
      {
        source: '/((?!api|_next/static|_next/image|favicon.ico).*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
      {
        source: '/_next/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  webpack(config, { dev }) {
    // Handle SVG files as URLs instead of React components
    config.module.rules.push({
      test: /\.svg$/,
      type: 'asset/resource',
    });

    // Disable CSS HMR in development to prevent errors
    if (dev) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
      };
    }

    return config;
  },
}

module.exports = nextConfig;