import { createRoot } from "react-dom/client";
import { lazy, Suspense, type ComponentType } from "react";
import Home from "./pages/Home";
import Article from "./pages/Article";
import { siteUrl } from "./lib/paths";
import "./styles/base.css";
import "./styles/refinements.css";
import "./styles/sidebar.css";
const mount = document.getElementById("root");
if (!mount) throw new Error("Missing app root");
const root = createRoot(mount);
const slug = mount.dataset.article;
const modules = import.meta.glob<{ ArticleContent: ComponentType }>("./content/*.tsx");
if (slug) {
  const loader = modules[`./content/${slug}.tsx`];
  if (!loader) root.render(<p>Article not found. <a href={siteUrl()}>Back to home</a></p>);
  else {
    const Content = lazy(() => loader().then(m => ({ default: m.ArticleContent })));
    root.render(<Suspense fallback={<p role="status">Loading article…</p>}><Article Content={Content} /></Suspense>);
  }
} else {
  function redirectLegacy() {
    const [area, post, heading] = location.hash.slice(1).split("/");
    if (area === "writing" && post && modules[`./content/${post}.tsx`]) location.replace(siteUrl(`articles/${post}/${heading ? `#${post}--${heading}` : ""}`));
  }
  redirectLegacy(); window.addEventListener("hashchange", redirectLegacy);
  root.render(<Home />);
}
