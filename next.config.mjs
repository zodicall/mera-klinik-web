/** @type {import('next').NextConfig} */
const isStaticExport = process.env.STATIC_EXPORT === 'true';

const nextConfig = {
  ...(isStaticExport ? { output: 'export' } : {}),
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: isStaticExport,
  },
  poweredByHeader: false,
};

export default nextConfig;
