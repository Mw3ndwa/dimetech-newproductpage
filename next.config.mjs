/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "cms.dimetechgroup.com",
      },
      {
        protocol: "https",
        hostname: "dimetechgroup.com",
      },
    ],
  },
  env: {
    _next_intl_trailing_slash: "false", // Explicitly setting this as required
  },
};

export default nextConfig;
