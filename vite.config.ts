import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { readdirSync } from "node:fs";
export default defineConfig({
  base: "/", // user site: radhikanarang24.github.io; use /repository-name/ for a project site
  plugins: [react()],
  build: { rollupOptions: { input: {
    home: resolve(process.cwd(), "index.html"),
    ...Object.fromEntries(readdirSync(resolve(process.cwd(), "articles"), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => [d.name, resolve(process.cwd(), "articles", d.name, "index.html")]))
  } } }
});
