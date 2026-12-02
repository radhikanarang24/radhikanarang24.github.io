import { ArticleCard } from "./ArticleCard";
import type { ArticleSummary } from "../../types/article";
export function ArticleGrid({ articles }: { articles: ArticleSummary[] }) {
  return <div className="articles">{articles.map(article => <ArticleCard key={article.slug} article={article} />)}</div>;
}
