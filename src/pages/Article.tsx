import { useEffect, useState } from "react";
import { Layout } from "../components/Layout";
import { SiteImage } from "../components/SiteImage";
import { DiagramFallback } from "../components/DiagramFallback";
import { TableOfContents } from "../components/blog/TableOfContents";
import { coverUrl, loadArticle } from "../lib/articles";
import { siteUrl } from "../lib/paths";
import type { Article as ArticleData } from "../types/article";
export default function Article({ slug }: { slug: string }) {
  const [article, setArticle] = useState<ArticleData>();
  const [error, setError] = useState(false);
  useEffect(() => {
    let alive = true;
    loadArticle(slug).then(data => { if (alive) setArticle(data); }).catch(() => { if (alive) setError(true); });
    return () => { alive = false; };
  }, [slug]);
  useEffect(() => {
    if (!article) return;
    document.title = `${article.title} | Radhika`;
    try {
      const id = decodeURIComponent(location.hash.slice(1));
      if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    } catch { /* Ignore invalid URL escapes. */ }
  }, [article]);
  return <Layout reading>{error ? <p>Article unavailable. <a href={siteUrl("writing/")}>Back to Writing</a></p> : !article ? <p role="status">Loading article…</p> :
    <section className="reading-page" data-reading={article.slug} aria-labelledby={`title-${article.slug}`}>
      <div className="article-crumb"><a href={siteUrl("#about")}>Home</a><span>/</span><a href={siteUrl("writing/")}>Writing</a><span>/</span><span>{article.title}</span></div>
      <article className="reading-content">
        <header className="reading-header"><div className="label">{article.category}</div><h1 id={`title-${article.slug}`}>{article.title}</h1><p className="article-meta">Radhika <span>·</span> {article.dateLabel}</p></header>
        <div className="reading-cover article-cover"><DiagramFallback className="cover-fallback" kind={article.fallback} /><SiteImage alt={article.coverAlt} className="original-cover" decoding="async" src={coverUrl(article)} /></div>
        <TableOfContents headings={article.headings} />
        {/* HTML is rendered by markdown-it during the build, with raw HTML disabled and unsafe link schemes blocked. */}
        <div className="article-body" dangerouslySetInnerHTML={{ __html: article.html }} />
        {article.hashnode && <div className="article-original">Also available on <a href={article.hashnode} target="_blank" rel="noopener noreferrer">Hashnode ↗</a></div>}
        <a className="article-back" href={siteUrl("writing/")}>← Back to Writing</a>
      </article>
    </section>}</Layout>;
}
