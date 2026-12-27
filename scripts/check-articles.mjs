/* Reads every article and stops the build if one isn't good enough to publish. */
import { readdirSync, readFileSync } from "fs";
import { basename, resolve } from "path";

const banned = ["—", "–", "in today's", "fast-paced", "game-changer", "game changer", "unlock", "elevate your", "seamless", "delve", "leverage", "landscape", "tapestry", "in conclusion", "look no further", "whether you're a", "it's not just", "isn't just", "as an ai", "lorem"];

export function readArticles(dir = resolve(import.meta.dirname, "../src/content/articles")) {
  const problems = [], titles = new Map();
  const list = readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => {
    const slug = basename(f, ".json"), a = JSON.parse(readFileSync(resolve(dir, f), "utf8"));
    const say = (t) => problems.push(`${slug}: ${t}`);
    for (const k of ["title", "category", "description", "date", "intro"]) if (typeof a[k] !== "string" || !a[k].trim()) say(`${k} is missing`);
    if (!/^[a-z0-9-]+$/.test(slug)) say("the file name can only have small letters, numbers and hyphens");
    if (!/^\d{4}-\d\d-\d\d$/.test(a.date)) say("date must look like 2027-01-31");
    if (!Array.isArray(a.sections) || a.sections.length < 3 || a.sections.some((s) => !s.heading || !s.paragraphs?.length)) say("needs at least 3 sections, each with a heading and paragraphs");
    if ((a.description ?? "").length > 200) say("description is longer than 200 characters");
    for (const s of a.sources ?? []) if (!s.title || !/^https:\/\//.test(s.url)) say("every source needs a title and an https link");
    const text = [a.title, a.description, a.intro, ...(a.sections ?? []).flatMap((s) => [s.heading, ...(s.paragraphs ?? [])])].join(" ");
    const words = text.split(/\s+/).length;
    if (words < 250) say(`only ${words} words`);
    for (const b of banned) if (text.toLowerCase().includes(b)) say(`contains "${b}"`);
    const t = a.title.toLowerCase().replace(/[^a-z0-9 ]/g, "");
    if (titles.has(t)) say(`has the same title as ${titles.get(t)}`);
    titles.set(t, slug);
    return { slug, ...a, readTime: `${Math.max(2, Math.round(words / 200))} min read` };
  });
  if (problems.length) throw new Error(`These articles can't be published yet:\n${problems.join("\n")}`);
  return list.sort((a, b) => (a.date === b.date ? a.slug.localeCompare(b.slug) : a.date < b.date ? 1 : -1));
}

if (process.argv[1] === import.meta.filename) console.log(`${readArticles().length} articles are fine`);
