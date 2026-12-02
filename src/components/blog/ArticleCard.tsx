import { DiagramFallback } from "../DiagramFallback";
import { SiteImage } from "../SiteImage";
import { articleUrl, coverUrl } from "../../lib/articles";
import type { ArticleSummary } from "../../types/article";
export function ArticleCard({ article }: { article: ArticleSummary }) {
  return <a aria-label={`Read ${article.title}`} className="article published-article" data-post={article.slug} href={articleUrl(article.slug)}>
    <div className="art article-cover">
      <DiagramFallback className="cover-fallback" kind={article.fallback} />
      <SiteImage alt={article.coverAlt} className="original-cover" decoding="async" loading="lazy" src={coverUrl(article)} />
    </div>
    <div className="article-bottom"><div className="article-detail">
      <div className="label">{article.category}</div><h4>{article.title}</h4><p>{article.description}</p>
    </div><span aria-hidden="true" className="article-arrow">→</span></div>
  </a>;
}
