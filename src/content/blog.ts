import list from "./article-list.json";
import type { Article, ArticleSummary } from "./types";

/* Made by scripts/articles.mjs from src/content/articles, newest first. */
export const articles = list as ArticleSummary[];
export const findArticle = (slug: string) => articles.find((a) => a.slug === slug);

/* The page is built with its own article inside it, so the text is there straight away. */
export function articleOnPage(slug: string): Article | null {
  const built = (globalThis as { __article?: Article }).__article;
  if (built?.slug === slug) return built;
  if (typeof document === "undefined") return null;
  const text = document.getElementById("article")?.textContent;
  const found = text ? (JSON.parse(text) as Article) : null;
  return found?.slug === slug ? found : null;
}

export const loadArticle = (slug: string): Promise<Article> =>
  fetch(`/articles/${slug}.json`).then((r) => (r.ok ? r.json() : Promise.reject(new Error("Article not found"))));
