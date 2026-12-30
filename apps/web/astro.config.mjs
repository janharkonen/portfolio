import node from "@astrojs/node";
import mdx from "@astrojs/mdx";
// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, envField, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
  output: "server",
  adapter: node({ mode: "standalone" }),
  integrations: [mdx()],
  site: "https://janharkonen.fi",
  redirects: {
    "/progress-tracker-old": "/progress-tracker",
  },
  security: {
    // Trust Railway/Cloudflare forwarded headers so Origin (https)
    // matches Astro's request URL. Without this, form POSTs get 403.
    allowedDomains: [{ hostname: "janharkonen.fi", protocol: "https" }],
  },
  fonts: [
    {
      name: "Inter",
      cssVariable: "--font-inter",
      provider: fontProviders.fontsource(),
      weights: ["100 900"], // variable range; page uses 300–900 (extrabold/black)
      styles: ["normal"],
      // latin covers ä/ö (U+00E4/U+00F6); latin-ext stays as a lazy @font-face fallback
      subsets: ["latin", "latin-ext"],
    },
  ],
  build: {
    // Keep component/Tailwind CSS as /_astro/*.css so style-src can stay
    // at 'self' (+ sha256 hashes for the Astro Font <style> only).
    inlineStylesheets: "never",
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // Emit processed <script> modules as /_astro/*.js instead of inlining
      // small ones, so script-src can stay at 'self' without 'unsafe-inline'.
      assetsInlineLimit: 0,
    },
  },
});


