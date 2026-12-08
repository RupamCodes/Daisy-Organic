export default {
  output: 'standalone',
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
      },
    ],
    qualities: [75, 100],
  },
  env: {
    NEXT_PUBLIC_DEMO_DISCLAIMER: 'This is an unofficial private demonstration of Daisy Organic products. Not for commercial use.',
  },
};