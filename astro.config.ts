// @ts-check
import { defineConfig } from "astro/config";

import react from "@astrojs/react";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";

import mdx from "@astrojs/mdx";
import pagefind from "astro-pagefind";

export default defineConfig({
  integrations: [
    icon(),
    react(),
    mdx(),
    pagefind({
      indexConfig: {
        keepIndexUrl: true,
        forceLanguage: "es",
        rootSelector: "html",
        excludeSelectors: ["nav", "header", "footer", ".no-index"]
      },
    }),
  ],

  build: {
    format: "file",
  },

  output: "static",

  adapter: vercel({
    webAnalytics: {
      enabled: process.env.NODE_ENV === "production",
    },
    maxDuration: 60,
    imageService: false,
    excludeFiles: ["./src/**/*.test.*", "./src/**/*.spec.*"],
  }),

  vite: {
    plugins: [tailwindcss()],
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            "react-vendor": ["react", "react-dom"],
            "motion-vendor": ["motion/react"],
            "icons-vendor": ["@/react-icons/md"],
          },
        },
      },
    },
    optimizeDeps: {
      include: ["react", "react-dom", "motion/react"],
    },
    ssr: {
      noExternal: ["motion/react"],
    },
  },

  compressHTML: true,
  site: "https://bluegallop.com.co",
});
