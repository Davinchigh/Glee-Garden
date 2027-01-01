/**
 * Next.js config for a static export.
 * Every page is pre-built, so the site can be hosted on any static host.
 */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
}
export default nextConfig
