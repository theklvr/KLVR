import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { BigStrip, Cards, Clients, Faq, Hero, Intro, More, Numbers, Page, Picker, Process, ProjectForm, Quote, Recognition, Section, ServicesPicker, Showreel, Stats, Work, Zigzag } from "../components/blocks";
import { Mark } from "../components/Mark";
import { industries, industryPath, servicePath, services, type Entry } from "../content/catalog";
import { CONTACT_EMAIL, intro, locations, PHONE, PHONE_HREF } from "../content/home";
import { teamMembers } from "../lib/content";

function EntryPage({ entry, path }: { entry: Entry; path: string }) {
  return (
    <Page path={path}>
      <Hero title={`${entry.headline}.`} slides={entry.work} />
      <Intro text={entry.summary} to={entry.link?.href ?? "/contact"} label={entry.link?.label ?? "Contact us"} />
      <Numbers />
      <Showreel />
      <Work title={`KLVR ${entry.name} Case Studies`} slugs={entry.work} />
      <ProjectForm />
      <Cards title={`KLVR ${entry.name} Expertise`} lead={`Here's what we can help you with. You can choose one of them or bring them together.`} items={entry.parts} />
      <Process />
      <Quote />
      <Faq />
      <Clients />
      <ServicesPicker />
      <Recognition />
    </Page>
  );
}
export function ServicePage() {
  const { slug } = useParams();
  const entry = services.find((e) => e.slug === slug);
  return entry ? <EntryPage key={slug} entry={entry} path={servicePath(entry)} /> : <Navigate to="/404" replace />;
}
export function IndustryPage() {
  const { slug } = useParams();
  const entry = industries.find((e) => e.slug === slug);
  return entry ? <EntryPage key={slug} entry={entry} path={industryPath(entry)} /> : <Navigate to="/404" replace />;
}

export const ServicesPage = () => (
  <Page path="/services">
    <Hero title="Creative services under one roof" />
    <Intro text={intro.services} to="/products" label="See our work" />
    <ServicesPicker />
    <BigStrip />
    <ProjectForm />
    <Quote />
    <Work />
    <Clients />
    <Numbers />
  </Page>
);
export const IndustriesPage = () => (
  <Page path="/industries">
    <Hero title="Industries we know and work with" />
    <Intro text={intro.industries} to="/products" label="See our work" />
    <Picker title="KLVR Industry Expertise" items={industries} path={industryPath} />
    <ProjectForm />
    <Quote />
    <Work />
    <Clients />
    <Numbers />
    <ProjectForm />
  </Page>
);
export const AgencyPage = () => (
  <Page path="/agency">
    <Hero title="KLVR is creative and technology" />
    <Intro text={intro.agency}><span className="logo">KLVR.</span></Intro>
    <ServicesPicker />
    <ProjectForm />
    <Showreel />
    <Section title="KLVR Founders">
      <div className="founders">
        <p>KLVR was founded by Saviour and James. They still work on projects themselves, so you can always talk to them.</p>
        {teamMembers.map((m) => (
          <figure key={m._id}>{m.image ? <img src={m.image} alt={m.name} width="960" height="1280" loading="lazy" /> : <div className="portrait"><Mark /><span>Photo coming soon</span></div>}<figcaption>{m.url ? <a href={m.url}>{m.name}</a> : m.name}<br />{m.role}</figcaption></figure>
        ))}
      </div>
    </Section>
    <Stats />
    <ProjectForm />
    <Quote full />
    <Zigzag />
    <Clients />
    <Recognition />
  </Page>
);
const roles = [
  ["Designers", "You can design a brand, a website or a flyer, and you can explain why you made each choice."],
  ["Developers", "You like building things that work well on slow phones and slow networks."],
  ["Writers", "You write the way people talk, and you're happy to cut your favourite sentence when it isn't helping."],
  ["Video editors", "You know how to tell a story quickly and when to leave a moment alone."],
  ["Marketers", "You care more about whether something worked than how many people saw it."],
  ["Event people", "You stay calm on the day and can keep a drone show, a planner and a venue on the same page."],
];

/* The time is filled in by the browser, so the page never shows a stale one. */
function Clock({ city, zone }: { city: string; zone: string }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const show = () => setTime(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: zone }));
    show();
    const t = setInterval(show, 10000);
    return () => clearInterval(t);
  }, [zone]);
  return <p><strong>{time || "\u00a0"}</strong>{city}</p>;
}

export const CareersPage = () => (
  <Page path="/careers">
    <Hero title="KLVR Careers and Opportunities" />
    <Section title="About KLVR"><Intro text={intro.careers} /></Section>
    <Stats />
    <section className="why wrap"><h2>Why work with KLVR?</h2><p>You'll work on real projects from the beginning and see them go live. Nobody will hide you behind a job title, and your ideas will be heard whether it's your first job or your tenth. We'll expect you to be curious, to tell the truth when something isn't working and to care about the people who will use what we make.</p><p>Send your work and a few lines about yourself to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p></section>
    <Section title="People we like to hear from">
      <div className="roles">
        {roles.map(([name, text]) => <article key={name}><h3>{name}</h3><p>{text}</p><More to="/contact">Send your work</More></article>)}
      </div>
    </Section>
    <Quote />
  </Page>
);
export const ContactPage = () => (
  <Page path="/contact" bare>
    <ProjectForm as="h1" title="Start a New Project with KLVR" />
    <div className="mailstrip" aria-hidden="true">{[0, 1, 2, 3].map((k) => <span key={k}>{CONTACT_EMAIL}</span>)}</div>
    <section className="place">
      <div><Clock city="Lagos" zone="Africa/Lagos" /><Clock city="Oklahoma City" zone="America/Chicago" /></div>
      <p>{locations.map((l) => <span key={l}>{l}<br /></span>)}<a href={PHONE_HREF}>{PHONE}</a></p>
    </section>
  </Page>
);
