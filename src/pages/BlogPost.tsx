import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Page, ProjectForm, Section } from "../components/blocks";
import { articleOnPage, articles, findArticle, loadArticle } from "../content/blog";

export default function BlogPost() {
  const { slug = "" } = useParams();
  const summary = findArticle(slug);
  return summary ? <Post key={slug} slug={slug} /> : <Navigate to="/blog" replace />;
}

function Post({ slug }: { slug: string }) {
  const summary = findArticle(slug)!;
  const [article, setArticle] = useState(() => articleOnPage(slug));
  useEffect(() => {
    if (!article) loadArticle(slug).then(setArticle).catch(() => location.reload());
  }, [article, slug]);
  const date = new Date(summary.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const others = articles.filter((a) => a.slug !== slug);
  const more = [...others.filter((a) => a.category === summary.category), ...others.filter((a) => a.category !== summary.category)].slice(0, 3);
  return (
    <Page path={`/blog/${slug}`} bare>
      <article className="article wrap">
        <h1>{summary.title}</h1>
        <p className="article__intro">{article?.intro ?? summary.description}</p>
        {article?.sections.map((s) => (
          <section key={s.heading}><h2>{s.heading}</h2>{s.paragraphs.map((t) => <p key={t}>{t}</p>)}</section>
        ))}
        {!!article?.sources?.length && (
          <section><h2>Where we checked</h2>{article.sources.map((s) => <p key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></p>)}</section>
        )}
        <p>KLVR, {date}</p>
      </article>
      <Section title="KLVR News">
        <div className="posts wrap">
          {more.map((a) => <Link key={a.slug} to={`/blog/${a.slug}`}><h3>{a.title}</h3><p>{a.description}</p></Link>)}
        </div>
      </Section>
      <ProjectForm />
    </Page>
  );
}
