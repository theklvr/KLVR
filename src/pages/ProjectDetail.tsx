import { Navigate, useParams } from "react-router-dom";
import { Hero, Intro, More, Page, ProjectForm, Work } from "../components/blocks";
import { workOrder } from "../content/home";
import { getProjectBySlug, projectPath } from "../content/projects";

export function ProjectDetail() {
  const { slug = "" } = useParams();
  const project = getProjectBySlug(slug);
  if (!project) return <Navigate to="/404" replace />;
  return (
    <Page path={projectPath(project)}>
      <Hero key={slug} title={project.name} slides={[slug]} />
      <Intro text={[project.shortDescription, ...project.overview].join(" ")} to={project.liveUrl} label="Visit website">
        {project.appUrl && <More to={project.appUrl}>Download for Android</More>}
      </Intro>
      <Work slugs={workOrder.filter((s) => s !== slug)} />
      <ProjectForm />
    </Page>
  );
}
