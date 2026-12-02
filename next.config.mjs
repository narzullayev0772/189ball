import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static site: `next build` writes plain HTML to out/, so there is no image optimizer at runtime.
  output: "export",
  images: { unoptimized: true },
  // /ru → out/ru/index.html, which every static host serves without rewrite rules.
  trailingSlash: true,
  turbopack: {
    root,
  },
};

export default nextConfig;
