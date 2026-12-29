import type { NextConfig } from "next";
import { version } from "./package.json";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.BASE_PATH || "",
  images: { unoptimized: true },
  // Shown in the footer. Only the version reaches the browser, not all of package.json.
  env: { NEXT_PUBLIC_VERSION: version },
};

export default nextConfig;
