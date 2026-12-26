import { useState } from "react";
import { Link } from "react-router-dom";
import { Clients, Page, ProjectForm, Recognition, ServicesPicker } from "../components/blocks";
import { getAllPosts } from "../lib/blog";

const kind = (category: string) => category.split(" / ")[0].toLowerCase().replace(/^\w/, (c) => c.toUpperCase());

export default function BlogIndex() {
  const posts = getAllPosts();
  const [filter, setFilter] = useState("All");
  const [find, setFind] = useState("");
  const [count, setCount] = useState(6);
  const shown = posts.filter((p) => (filter === "All" || kind(p.category) === filter) && p.title.toLowerCase().includes(find.toLowerCase()));
  return (
    <Page path="/blog" bare>
      <section className="news wrap">
        <h1>KLVR News</h1>
        <div className="news__bar">
          <div>
            {["All", ...new Set(posts.map((p) => kind(p.category)))].slice(0, 5).map((f) => (
              <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <input type="search" placeholder="Search" aria-label="Search news" value={find} onChange={(e) => setFind(e.target.value)} />
        </div>
        <div className="news__grid">
          {shown.slice(0, count).map((p, i) => (
            <Link key={p._id} to={`/blog/${p.slug}`}>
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
