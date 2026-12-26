import type { NextConfig } from "next";

const repoName = process.env.REPOSITORY_NAME;
console.log("repoName", repoName);

const nextConfig: NextConfig = {
  // Cache Components and Partial Prefetching aren't supported with static export.
  // cacheComponents: true,
  // partialPrefetching: true,
  ...(repoName
    ? {
      output: "export",
      basePath: `/${repoName}`,
      assetPrefix: `/${repoName}/`,
      images: { unoptimized: true },
    }
    : {}
  ),
  serverExternalPackages: ["yahoo-finance2"],
};

export default nextConfig;
