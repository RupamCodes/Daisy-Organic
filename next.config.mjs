export default {
  output: 'standalone',
  reactStrictMode: true,
  swcMinify: true,
  experimental: {
    animate: true,
  },
  images: {
    remotePatterns: [],
  },
  env: {
    NEXT_PUBLIC_DEMO_DISCLAIMER: 'This is an unofficial private demonstration of Daisy Organic products. Not for commercial use.',
  },
};