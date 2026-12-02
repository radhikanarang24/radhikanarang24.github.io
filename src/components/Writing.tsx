import { articles } from "../lib/articles";
import { ArticleGrid } from "./blog/ArticleGrid";
import { siteUrl } from "../lib/paths";
export function Writing() {
  return <section className="section" id="writing">
    <div className="sectionhead"><h2>Writing</h2></div>
    <p>Exploring software engineering, system design and the challenges of building reliable systems.</p>
    <ArticleGrid articles={articles.slice(0, 4)} />
    {articles.length > 4 && <a className="view-all" href={siteUrl("writing/")}>View all articles →</a>}
  </section>;
}
