import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    outDir: "dist",
    assetsDir: "assets",
    emptyOutDir: true,
    sourcemap: false,
  },
  preview: {
    host: "0.0.0.0",
    allowedHosts: true,
    port: 8080,
    strictPort: true,
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: true,
    port: 8080,
    strictPort: true,
  },
});
