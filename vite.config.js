import { defineConfig } from "vite";

export default defineConfig({
  root: ".", // your index.html root
  base: "./", // ensures correct paths in production
  build: {
    outDir: "dist",
    assetsDir: "assets", // images, CSS, etc
  },
});
