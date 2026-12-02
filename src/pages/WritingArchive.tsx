import { Layout } from "../components/Layout";
import { ArticleGrid } from "../components/blog/ArticleGrid";
import { articles } from "../lib/articles";
import { siteUrl } from "../lib/paths";
import { useWritingAlignment } from "../hooks/useWritingAlignment";
export default function WritingArchive() {
  useWritingAlignment();
  return <Layout reading><section className="section" id="writing"><div className="article-crumb"><a href={siteUrl()}>Home</a><span>/</span><span>Writing</span></div><div className="sectionhead"><h2>Writing</h2></div><p>Exploring software engineering, system design and the challenges of building reliable systems.</p><ArticleGrid articles={articles} /></section></Layout>;
}
