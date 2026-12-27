/* The site only carries a short list of the articles. The full text of each one sits in its own file, so pages stay light. */
import { mkdirSync, rmSync, writeFileSync } from "fs";
import { resolve } from "path";
import { readArticles } from "./check-articles.mjs";

const root = resolve(import.meta.dirname, "..");
const all = readArticles();
rmSync(resolve(root, "public/articles"), { recursive: true, force: true });
mkdirSync(resolve(root, "public/articles"), { recursive: true });
for (const a of all) writeFileSync(resolve(root, `public/articles/${a.slug}.json`), JSON.stringify(a));
writeFileSync(resolve(root, "src/content/article-list.json"), JSON.stringify(all.map(({ slug, title, category, description, date, readTime }) => ({ slug, title, category, description, date, readTime }))));
console.log(`${all.length} articles ready`);
