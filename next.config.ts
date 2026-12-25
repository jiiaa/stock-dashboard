import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  serverExternalPackages: ["yahoo-finance2", "@e965/xlsx"],
};

export default nextConfig;
