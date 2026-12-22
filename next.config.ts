import type { NextConfig } from "next";
import { BASE_PATH } from "./src/Utils/Site";

const nextConfig: NextConfig = {
  // GitHub Pages only serves files, so the whole site is generated at build time.
  output: "export",
  basePath: BASE_PATH,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
