import { useState } from "react";
import { Link } from "react-router-dom";
import { Clients, Page, ProjectForm, Recognition, ServicesPicker } from "../components/blocks";
import { articles } from "../content/blog";

const kind = (category: string) => category.split(" / ")[0].toLowerCase().replace(/^\w/, (c) => c.toUpperCase());

export default function BlogIndex() {
  const [filter, setFilter] = useState("All");
  const [find, setFind] = useState("");
  const [count, setCount] = useState(6);
  const shown = articles.filter((p) => (filter === "All" || kind(p.category) === filter) && p.title.toLowerCase().includes(find.toLowerCase()));
  return (
    <Page path="/blog" bare>
      <section className="news wrap">
        <h1>KLVR News</h1>
        <div className="news__bar">
          <div>
            {["All", ...new Set(articles.map((p) => kind(p.category)))].slice(0, 7).map((f) => (
              <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <input type="search" placeholder="Search" aria-label="Search news" value={find} onChange={(e) => setFind(e.target.value)} />
        </div>
        <div className="news__grid">
          {/* Every article is in the page so search engines can find it. The older ones wait behind "show more". */}
          {shown.map((p, i) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} hidden={i >= count}>
              <img src={p.slug.includes("tys") ? "/images/projects/tys.webp" : ["lasemaroni", "purifix-photography", "treasurense", "cece-the-designer", "questify", "blocly"].map((n) => `/images/projects/${n}.webp`)[i % 6]} alt="" loading="lazy" />
              <h2>{p.title}</h2>
              <span>{p.category.split(" / ").map(kind).join(" / ")}</span>
            </Link>
          ))}
        </div>
        {shown.length === 0 && <p>No articles match that.</p>}
        {shown.length > count && <button type="button" className="news__more" onClick={() => setCount(count + 6)}>show more</button>}
      </section>
      <Clients />
      <ServicesPicker />
      <ProjectForm />
      <Recognition />
    </Page>
  );
}
