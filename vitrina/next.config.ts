import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // This folder has its own lockfile. Without this, Next treats the parent
  // tours project as the app root and shows a workspace warning.
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
