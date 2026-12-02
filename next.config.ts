import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  async redirects() {
    // An older version of the site served the resume at /resume, and Google still lists it.
    return [{ source: "/resume", destination: "/Vishvajeet_Zala.pdf", permanent: true }];
  },
};

export default createMDX()(nextConfig);
