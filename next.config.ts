import type { NextConfig } from "next";

const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
console.log("repoName", repoName);

const nextConfig: NextConfig = {
  // Cache Components and Partial Prefetching aren't supported with static export.
  // cacheComponents: true,
  // partialPrefetching: true,
  ...(repoName
    ? {
      output: "export",
      basePath: `/${repoName}`,
      images: { unoptimized: true },
    }
    : {}
  ),
  serverExternalPackages: ["yahoo-finance2"],
};

export default nextConfig;
