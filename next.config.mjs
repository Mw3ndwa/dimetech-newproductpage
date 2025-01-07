import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "cms.dimetechgroup.com",
        port: "",
      },
    ],
  },
  env: {
    _next_intl_trailing_slash: "false", // Explicitly setting this as required
  },
};

export default withNextIntl(nextConfig);
