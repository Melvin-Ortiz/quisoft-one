import path from "node:path";
import type { NextConfig } from "next";

const config: NextConfig = {
  output: "standalone",
  // Monorepo: el paquete independiente incluye lo que haga falta de packages/ y contenido/.
  outputFileTracingRoot: path.join(__dirname, "../.."),
  transpilePackages: ["@quisoft/ui"],
  poweredByHeader: false,
  reactStrictMode: true,
};

export default config;
