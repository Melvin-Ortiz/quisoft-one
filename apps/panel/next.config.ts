import path from "node:path";
import type { NextConfig } from "next";

const config: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: path.join(__dirname, "../.."),
  transpilePackages: ["@quisoft/ui"],
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    // El panel nunca se indexa ni se puede incrustar en otro sitio.
    return [
      {
        source: "/:ruta*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "same-origin" },
        ],
      },
    ];
  },
};

export default config;
