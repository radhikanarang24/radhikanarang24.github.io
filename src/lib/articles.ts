import { articles } from "virtual:blog-index";
import { siteUrl } from "./paths";
import type { Article, ArticleSummary } from "../types/article";
export { articles };
export const articleUrl = (slug: string) => siteUrl(`articles/${slug}/`);
export const coverUrl = (article: ArticleSummary) => /^https?:\/\//i.test(article.cover) ? article.cover : siteUrl(article.cover);
export async function loadArticle(slug: string): Promise<Article> {
  const response = await fetch(siteUrl(`article-data/${slug}.json`));
  if (!response.ok) throw new Error(`Could not load article (${response.status})`);
  return await response.json() as Article;
}
