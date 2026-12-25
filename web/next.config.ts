/**
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/output
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/reactCompiler
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/turbopack
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/headers#strict-transport-security
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/rewrites
 */
import type { NextConfig } from "next";
import { defaultLocale, locales } from "./lib/locales";

/** Pattern of the page addresses without a language. */
const pages =
  "sign-in|sign-up|consent|forgot-password|reset-password|change-password";

const nextConfig: NextConfig = {
  output: "standalone",
  reactCompiler: true,
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "Strict-Transport-Security", value: "max-age=63072000" },
      ],
    },
  ],
  redirects: async () => [
    { source: `/${defaultLocale}`, destination: "/", permanent: true },
    {
      source: `/${defaultLocale}/:path+`,
      destination: "/:path+",
      permanent: true,
    },
  ],
  rewrites: async () => [
    { source: "/", destination: `/${defaultLocale}` },
    {
      source: `/:page(${pages})`,
      destination: `/${defaultLocale}/:page`,
    },
    {
      source: `/:missing((?!(?:${locales.join("|")}|api|_next)(?:/|$)).*)`,
      destination: `/${defaultLocale}/:missing`,
    },
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
