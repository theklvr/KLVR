import { getRouteSeo } from "../content/seo";
import { Seo } from "./Seo";

export function PageSeo({ path }: { path: string }) {
  const { title, description, canonical, image, robots, jsonLd } = getRouteSeo(path);
  return <Seo {...{ title, description, canonical, image, robots, jsonLd }} />;
}
