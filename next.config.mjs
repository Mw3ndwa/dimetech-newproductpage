const withMDX = require("@next/mdx")();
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
};

module.exports = withNextIntl(withMDX(nextConfig));
