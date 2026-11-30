import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: false },
      {
        source: "/about-us/management-team",
        destination: "/about/leadership",
        permanent: false,
      },
      {
        source: "/about-us/staff-bios",
        destination: "/about/team",
        permanent: false,
      },
      {
        source: "/about/management-team",
        destination: "/about/leadership",
        permanent: false,
      },
      {
        source: "/about/staff",
        destination: "/about/team",
        permanent: false,
      },
      {
        source: "/about-resource-lighting-energy",
        destination: "/process",
        permanent: false,
      },
      { source: "/contact-us", destination: "/contact", permanent: false },
      { source: "/privacy-policy", destination: "/privacy", permanent: false },
      { source: "/projects", destination: "/showcase", permanent: false },
    ];
  },
};

export default nextConfig;
