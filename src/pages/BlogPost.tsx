import { Link, Navigate, useParams } from "react-router-dom";
import { Page, ProjectForm, Section } from "../components/blocks";
import { getAllPosts, getPostBySlug } from "../lib/blog";

export default function BlogPost() {
  const { slug = "" } = useParams();
  const post = getPostBySlug(slug);
  if (!post) return <Navigate to="/blog" replace />;
  const date = new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <Page path={`/blog/${post.slug}`} bare>
      <article className="article wrap">
        <h1>{post.title}</h1>
        <p className="article__intro">{post.intro}</p>
        {post.sections.map((s) => (
          <section key={s.heading}><h2>{s.heading}</h2>{s.paragraphs.map((t) => <p key={t}>{t}</p>)}</section>
        ))}
        <p>KLVR, {date}</p>
      </article>
      <Section title="KLVR News">
        <div className="posts wrap">
          {getAllPosts().filter((p) => p.slug !== slug).slice(0, 3).map((p) => (
            <Link key={p._id} to={`/blog/${p.slug}`}><h3>{p.title}</h3><p>{p.description}</p></Link>
          ))}
        </div>
      </Section>
      <ProjectForm />
    </Page>
  );
}
