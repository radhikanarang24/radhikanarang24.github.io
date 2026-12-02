import type { Article } from "../../types/article";
export function TableOfContents({ headings }: { headings: Article["headings"] }) {
  if (!headings.length) return null;
  return <nav aria-label="In this article" className="article-toc"><strong>In this article</strong><ul>
    {headings.map(heading => <li key={heading.id}><a href={`#${heading.id}`}>{heading.text}</a></li>)}
  </ul></nav>;
}
