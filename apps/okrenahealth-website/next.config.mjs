import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */

const nextConfiguration = {
  reactStrictMode: true,
  output: "standalone",
  outputFileTracingRoot: fileURLToPath(new URL("../..", import.meta.url)),
  transpilePackages: ["@okrenahealth/ui", "@okrenahealth/icons"],
  typescript: {
    ignoreBuildErrors: false,
  },
  compiler: {
    // Drop debugging output from production builds, but keep errors and
    // warnings: the API routes report storage and email failures with them,
    // and they are the only record of those failures in Vercel's logs.
    removeConsole:
      process.env.NODE_ENV === "production"
        ? { exclude: ["error", "warn"] }
        : false,
  },
};

export default nextConfiguration;
