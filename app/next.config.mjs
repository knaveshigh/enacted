/** Static export: the whole app is files on a CDN. Personal data never leaves the browser. */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: false
};
export default nextConfig;
