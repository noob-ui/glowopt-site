import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Static build for Cloudflare Pages.
// Output directory: dist  (Pages "Build output directory" ayarı ile aynı olmalı)
export default defineConfig({
  plugins: [react()],
  base: "/",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    // Harici CDN yok: tum CSS/JS yerel olarak bundle edilir.
    assetsInlineLimit: 0,
  },
  server: {
    port: 5180,
  },
  preview: {
    port: 4180,
  },
});
