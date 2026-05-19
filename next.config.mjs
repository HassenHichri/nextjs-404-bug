import withBundleAnalyzer from '@next/bundle-analyzer';

const nextConfig = {
  /* config options here */
  reactStrictMode: true,
};

export default withBundleAnalyzer({
    enabled: process.env.ANALYZE === 'true',
})(nextConfig);
