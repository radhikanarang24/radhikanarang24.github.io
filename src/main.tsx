import { createRoot } from "react-dom/client";
import { lazy, Suspense } from "react";
import Home from "./pages/Home";
import { articles, articleUrl } from "./lib/articles";
import { siteUrl } from "./lib/paths";
import "./styles/base.css";
import "./styles/refinements.css";
import "./styles/sidebar.css";
import "./styles/blog.css";
const Article = lazy(() => import("./pages/Article"));
const WritingArchive = lazy(() => import("./pages/WritingArchive"));
const mount = document.getElementById("root");
if (!mount) throw new Error("Missing app root");
const root = createRoot(mount);
const slug = mount.dataset.article;
if (slug) {
  root.render(articles.some(article => article.slug === slug) ? <Suspense fallback={<p role="status">Loading article…</p>}><Article slug={slug} /></Suspense> : <p>Article not found. <a href={siteUrl()}>Back to home</a></p>);
} else if (mount.dataset.page === "writing") {
  root.render(<Suspense fallback={<p role="status">Loading writing…</p>}><WritingArchive /></Suspense>);
} else {
  function redirectLegacy() {
    const [area, post, heading] = location.hash.slice(1).split("/");
    if (area === "writing" && post && articles.some(article => article.slug === post)) location.replace(articleUrl(post) + (heading ? `#${post}--${heading}` : ""));
  }
  redirectLegacy(); window.addEventListener("hashchange", redirectLegacy);
  root.render(<Home />);
}
