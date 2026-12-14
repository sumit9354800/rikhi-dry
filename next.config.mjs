/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` creates an /out folder you can upload anywhere.
  // (On Vercel you can keep this as is too.)
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
