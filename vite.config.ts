import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { generateBlog } from "./scripts/generate-blog";
const blog = generateBlog(process.cwd());
export default defineConfig({
  base: "/", // root GitHub Pages user site
  plugins: [react(), {
    name: "portfolio-blog-index",
    resolveId(id) { if (id === "virtual:blog-index") return "\0virtual:blog-index"; },
    load(id) { if (id === "\0virtual:blog-index") return `export const articles = ${JSON.stringify(blog.summaries)};`; }
  }],
  build: { rollupOptions: { input: blog.inputs } }
});
