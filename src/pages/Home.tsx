import { BigStrip, Clients, Faq, Hero, Intro, Numbers, Page, ProjectForm, Quote, Recognition, ServicesPicker, Showreel, Work } from "../components/blocks";
import { intro, workOrder } from "../content/home";

export default function Home() {
  return (
    <Page path="/">
      <Hero title="Creative agency for businesses people trust." mark slides={workOrder} />
      <Intro text={intro.home} to="/products" label="See our work" />
      <Numbers />
      <Showreel />
      <ServicesPicker />
      <Clients />
      <BigStrip />
      <ProjectForm />
      <Quote full />
      <Recognition />
      <Work />
      <Faq />
    </Page>
  );
}
