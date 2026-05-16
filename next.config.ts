import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Parent directory has a package-lock.json; without this, Next.js
  // treats ~/ as the workspace root and src/app is never discovered.
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
