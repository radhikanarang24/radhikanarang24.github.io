export type DiagramKind = "agent" | "queue" | "events" | "graph";
export interface ArticleSummary {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  category: string;
  cover: string;
  coverAlt: string;
  fallback: DiagramKind;
  hashnode?: string;
  order: number;
}
export interface Article extends ArticleSummary {
  html: string;
  headings: { id: string; text: string }[];
}
