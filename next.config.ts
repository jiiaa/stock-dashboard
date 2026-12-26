import type { NextConfig } from "next";

const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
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
