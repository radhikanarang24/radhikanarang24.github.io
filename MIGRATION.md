# Markdown blog migration

Apply this patch to the existing React + TypeScript portfolio, not to a new Vite project.

1. Stop the dev/preview server. Back up the current folder (or commit current work if using Git).
2. Copy the **contents** of this patch folder into the folder containing your existing `package.json`. Merge the `src` directories; replace the four files `vite.config.ts`, `src/main.tsx`, `src/components/Writing.tsx`, `src/pages/Article.tsx`. Keep your existing `package.json`, `package-lock.json`, `README.md`, `public/assets/`, `src/styles/`, and `.github/` workflow. New files are listed below.
3. In the project root (PowerShell), remove the old article content and manual entry points:

   ```powershell
   Remove-Item -Recurse -Force .\src\content
   Remove-Item -Recurse -Force .\articles
   ```

   These are the old TSX articles and four HTML entry points in the original project. Back up any edits first; the four original posts are supplied in `blogs/`.
4. Append these lines to the existing `.gitignore` (do not remove other entries):

   ```gitignore
   /articles/
   /writing/
   /public/article-data/
   /public/sitemap.xml
   /public/rss.xml
   ```

5. Install the build-only dependencies and validate:

   ```powershell
   npm install -D gray-matter markdown-it @types/markdown-it
   npm run build
   npm run preview
   ```

   Open the localhost URL from the terminal. Verify all four cards, four article pages, images, tables and code blocks, plus `/writing/`, `/rss.xml` and `/sitemap.xml`. Refresh an individual article URL to verify direct navigation. Stop the preview with Ctrl+C.
6. When satisfied, commit the source files and updated `package-lock.json` as usual. The current Pages workflow builds everything; no workflow changes needed. If the old `articles/` was already committed, its deletion should be staged (and generated files ignored); use `git rm -r --cached --ignore-unmatch articles` if Git is still tracking those entry points. Do not delete the newly generated article-data from `dist/`.

## New files

- `blogs/*.md`: the four full posts plus front matter.
- `scripts/generate-blog.ts`: discovers published posts, validates metadata, renders Markdown without raw HTML, creates table of contents and static entries, writes JSON data, RSS and sitemap.
- `src/blog-modules.d.ts`, `src/types/article.ts`, `src/lib/articles.ts`: typed blog metadata and data loading.
- `src/components/blog/{ArticleCard,ArticleGrid,TableOfContents}.tsx`: reusable UI.
- `src/pages/WritingArchive.tsx`: archive.
- `src/styles/blog.css`: additive Markdown content styles.

## Publish a fifth article

Create `blogs/my-new-article.md` with the following front matter and body. Save its cover under `public/assets/images/covers/`. File name determines the slug; do not change it after publication if you want URLs to remain stable.

```markdown
---
title: "Understanding AI Agents: Beyond LLM API Calls"
description: "A practical introduction to agentic workflows."
date: "2026-12-02"
category: "AI"
cover: "assets/images/covers/my-new-article.webp"
coverAlt: "AI agents illustration"
fallback: "agent"
draft: false
---

Your introduction.

## First section

Article content goes here.
```

Optional: add `hashnode: "https://your-blog.example/my-new-article"` when published there; `dateLabel` overrides displayed date; `order` breaks same-date ties (lower values first). Set `draft: true` to exclude an unfinished article from the site, RSS and sitemap. The source is still visible in a public repository, so don't commit confidential drafts. The homepage shows the latest four published posts; the archive lists all, and a View all link appears when there are more than four. After editing or adding posts, restart `npm run dev` to regenerate the content; `npm run build` always regenerates automatically. Local inline images can use `/assets/images/...` for this root-domain deployment.

The two newer articles use their original supplied Markdown and uploaded covers. Older posts were converted from the approved portfolio article bodies; their original diagrams and external URLs are retained. The two newer dates are the previously displayed update dates, not verified original publication dates. The migration was syntax-checked and article structure compared with the original; npm dependencies could not be installed in the authoring environment, so a full build/browser test is still required locally.
