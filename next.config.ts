import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "192.168.*.*", 
        port: "", 
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
    unoptimized: process.env.NODE_ENV === "development",
  },

 
  async redirects() {
    return [
      {
        source: "/education",
        destination: "/achievements",
        permanent: true,
      },
      {
        source: "/education/:id",
        destination: "/achievements/:id",
        permanent: true,
      },
      {
        source: "/integration",
        destination: "/events",
        permanent: true,
      },
      {
        source: "/integration/:id",
        destination: "/events/:id",
        permanent: true,
      },
      {
        source: "/national-integration",
        destination: "/events",
        permanent: true,
      },
      {
        source: "/national-integration/:id",
        destination: "/events/:id",
        permanent: true,
      },
    ];
  },

  webpack: (config) => {

    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      "pdfjs-dist/build/pdf": "pdfjs-dist/legacy/build/pdf.js",
    };

    return config;
  },
};

export default nextConfig;
