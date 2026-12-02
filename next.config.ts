import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  async redirects() {
    // Older versions of the site served the resume at these URLs, and Google still lists them.
    return ["/resume", "/resume.pdf"].map((source) => ({
      source,
      destination: "/Vishvajeet_Zala.pdf",
      permanent: true,
    }));
  },
};

export default createMDX()(nextConfig);
