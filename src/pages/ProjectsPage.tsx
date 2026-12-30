import { Link } from "react-router-dom";
import { Clients, findWork, Hero, Page, ProjectForm } from "../components/blocks";
import { tags, workOrder, workTitles } from "../content/home";
import { projectPath } from "../content/projects";

export const ProjectsPage = () => (
  <Page path="/products">
    <Hero title="Work we're proud to show you" />
    <section className="grid wrap">
      {findWork(workOrder).map((p, i) => (
        <Link key={p.id} to={projectPath(p)} className="job">
          <span className="job__img"><img src={p.previewImage} alt={`${workTitles[p.slug]}, by KLVR`} width="1440" height="900" loading={i > 1 ? "lazy" : "eager"} /><em>View project <i>&rsaquo;</i></em></span>
          <b>{String(i + 1).padStart(2, "0")}</b>
          <strong>{workTitles[p.slug]}</strong>
          <span>{tags[p.slug]}</span>
        </Link>
      ))}
    </section>
    <Clients />
    <ProjectForm />
  </Page>
);
