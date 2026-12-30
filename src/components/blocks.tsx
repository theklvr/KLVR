import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Mark } from "./Mark";
import { PageSeo } from "./PageSeo";
import { projectPath, projects } from "../content/projects";
import { sendContact } from "../lib/contact";
import { awards, belief, beliefShort, clients, CONTACT_EMAIL, faq, interests, numbers, path as steps, process, stats, strip, tags, WHATSAPP, workOrder, workTitles } from "../content/home";
import { servicePath, services, type Entry } from "../content/catalog";

export const findWork = (slugs: string[]) => slugs.flatMap((s) => projects.filter((p) => p.slug === s));
const two = (n: number) => String(n).padStart(2, "0");
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Sections rise into place the first time they come on screen. */
function useReveal() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current || calm()) return;
    const seen = new IntersectionObserver((list) => {
      for (const e of list) if (e.isIntersecting) { e.target.classList.add("shown"); seen.unobserve(e.target); }
    }, { rootMargin: "0px 0px -12% 0px" });
    for (const el of ref.current.querySelectorAll(".intro > *, .numbers > *, .stats > *, .reel > *, .sec__title, .picker, .clients > *, .form > *, .recog > *, .job, .cards > *, .process > *, .zigzag > *, .faq > *, .founders > *, .roles > *, .news__grid > *")) {
      if (el.getBoundingClientRect().top < innerHeight) continue;
      el.classList.add("rise");
      seen.observe(el);
    }
    return () => seen.disconnect();
  }, []);
  return ref;
}

export function Page({ path, children, bare = false }: { path: string; children: ReactNode; bare?: boolean }) {
  const main = useReveal();
  return (
    <>
      <PageSeo path={path} />
      <Header />
      <main ref={main} className={bare ? "bare" : ""}>{children}</main>
      <Footer />
      {path !== "/contact" && <Link to="/contact" className="float">New Project?</Link>}
    </>
  );
}

export function Strip() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>{strip.map((t) => <li key={t}>{t}<i>&rsaquo;</i></li>)}</ul>
  );
  return <div className="strip">{row(false)}{row(true)}</div>;
}

export function Hero({ title, mark = false, slides }: { title: string; mark?: boolean; slides?: string[] }) {
  return (
    <>
      <section className={`hero${slides ? " hero--slides" : ""}`}>
        {mark && <Mark className="hero__mark" />}
        <div className="wrap">
          <h1>{title}</h1>
          <p className="hero__note">Lagos and<br />Oklahoma City</p>
        </div>
      </section>
      {slides ? <Slides slugs={slides} /> : <Strip />}
    </>
  );
}

function Slides({ slugs }: { slugs: string[] }) {
  const list = findWork(slugs);
  const [on, setOn] = useState(0);
  const [hold, setHold] = useState(false);
  const go = (step: number) => setOn((n) => (n + step + list.length) % list.length);
  useEffect(() => {
    if (hold || list.length < 2 || calm()) return;
    const t = setTimeout(() => go(1), 5000);
    return () => clearTimeout(t);
  }, [on, hold, list.length]);
  const p = list[on];
  return (
    <section className="slides" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="slides__strip"><Strip /></div>
      <Link to={projectPath(p)} className="slides__img" aria-label={workTitles[p.slug]}>
        {list.map((s, i) => (
          <img key={s.id} src={s.previewImage} alt={`${workTitles[s.slug]}, by KLVR`} width="1440" height="900" className={i === on ? "on" : ""} loading={i ? "lazy" : "eager"} />
        ))}
      </Link>
      <div className="slides__text">
        <Link to={projectPath(p)}><strong>{workTitles[p.slug]}</strong></Link>
        <span>{tags[p.slug]}</span>
      </div>
      <div className="slides__bar"><i style={{ width: `${((on + 1) / list.length) * 100}%` }} /></div>
      <div className="slides__nav">
        <button type="button" onClick={() => go(-1)} aria-label="Previous project">&lsaquo;</button>
        <span>{two(on + 1)} / {two(list.length)}</span>
        <button type="button" onClick={() => go(1)} aria-label="Next project">&rsaquo;</button>
      </div>
    </section>
  );
}

export function Section({ title, children, tone = "" }: { title: string; children: ReactNode; tone?: string }) {
  return (
    <section className={`sec ${tone}`}>
      <h2 className="sec__title">{title}</h2>
      {children}
    </section>
  );
}

export const More = ({ to, children }: { to: string; children: ReactNode }) =>
  to.startsWith("http")
    ? <a className="more" href={to}>{children} <i>&rsaquo;</i></a>
    : <Link className="more" to={to}>{children} <i>&rsaquo;</i></Link>;

export const Intro = ({ text, to, label, children }: { text: string; to?: string; label?: string; children?: ReactNode }) => (
  <section className="intro">
    <p>{text}</p>
    {to && <More to={to}>{label}</More>}
    {children}
  </section>
);

/* Counts up when it comes on screen. The real number is always in the page itself. */
function Count({ to }: { to: string }) {
  const ref = useRef<HTMLElement>(null);
  const [text, setText] = useState(to);
  useEffect(() => {
    if (!ref.current || calm()) return;
    const end = parseInt(to, 10);
    let frame = 0;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1300);
        const n = Math.round(end * (1 - (1 - t) ** 3));
        setText(t < 1 ? String(n) : to);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    seen.observe(ref.current);
    return () => { seen.disconnect(); cancelAnimationFrame(frame); };
  }, [to]);
  return <strong ref={ref}>{text}</strong>;
}

export const Numbers = () => (
  <section className="numbers">
    {numbers.map((n) => (
      <div key={n.text}><Count to={n.number} /><p>{n.text}</p></div>
    ))}
  </section>
);

export const Stats = () => (
  <Section title="KLVR Key Statistics">
    <div className="stats">
      {stats.map((s) => <div key={s.title}><h3>{s.title}</h3><Count to={s.number} /><p>{s.text}</p></div>)}
    </div>
  </Section>
);

export function Showreel() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || calm()) return;
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) video.play().catch(() => {}); else video.pause(); }, { threshold: 0.35 });
    seen.observe(video);
    return () => seen.disconnect();
  }, []);
  return (
    <section className="reel">
      <div className="reel__video">
        <video ref={ref} src="/Assets/klvr-showreel.mp4" poster="/Assets/klvr-showreel.jpg" muted loop playsInline controls preload="none" aria-label="Short video of KLVR client websites" />
      </div>
      <div>
        <h2>KLVR Agency Showreel</h2>
        <p>This is a short look at websites and products we've made for a musician, a photographer, a designer, a model and a few startups. We didn't use mockups or made-up brands, so everything you see here is real work. You can open each one from our work page and spend some time on it. We think that's the fairest way to judge an agency.</p>
      </div>
    </section>
  );
}

export function Picker({ title, items, path }: { title: string; items: Entry[]; path: (e: Entry) => string }) {
  const [on, setOn] = useState(0);
  return (
    <Section title={title}>
      <div className="picker">
        <div className="picker__names">
          {items.map((item, i) => (
            <button key={item.slug} type="button" aria-pressed={i === on} onClick={() => setOn(i)} onMouseEnter={() => setOn(i)}>
              <span>{two(i + 1)}</span>{item.name}
            </button>
          ))}
        </div>
        <div className="picker__info">
          {items.map((item, i) => (
            <div key={item.slug} hidden={i !== on}>
              <ul className="chips">{item.chips.map((c) => <li key={c}><Link to={path(item)}>{c}</Link></li>)}</ul>
              <p>{item.summary}</p>
              <More to={path(item)}>More about {item.name}</More>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export const ServicesPicker = () => <Picker title="KLVR Creative Services" items={services} path={servicePath} />;

export const Clients = () => (
  <Section title="KLVR Clients" tone="sec--grey">
    <ul className="clients">{clients.map((c) => <li key={c}>{c}</li>)}</ul>
  </Section>
);

export const BigStrip = () => (
  <div className="bigstrip" aria-hidden="true">
    {[0, 1].map((k) => <p key={k}>{strip.map((t) => `${t} — `.replace("—", "-")).join("")}</p>)}
  </div>
);

export function Quote({ full = false }: { full?: boolean }) {
  const children = full ? belief : beliefShort;
  const ref = useRef<HTMLParagraphElement>(null);
  const words = children.split(" ");
  const [lit, setLit] = useState(words.length);
  useEffect(() => {
    if (calm()) return;
    const update = () => {
      const box = ref.current?.getBoundingClientRect();
      if (!box) return;
      const t = (innerHeight * 0.85 - box.top) / (box.height + innerHeight * 0.2);
      setLit(Math.round(Math.min(1, Math.max(0, t)) * words.length));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [words.length]);
  const marks = <svg viewBox="0 0 48 38" aria-hidden="true"><path d="M0 38V18Q0 0 20 0V9Q11 9 11 18H20V38ZM28 38V18Q28 0 48 0V9Q39 9 39 18H48V38Z" /></svg>;
  return (
    <section className={`quote wrap${full ? " quote--full" : ""}`} aria-label="What KLVR believes">
      {marks}
      <p ref={ref}>{words.map((w, i) => <span key={i} className={i < lit ? "" : "dim"}>{w} </span>)}</p>
      {marks}
    </section>
  );
}

export const Recognition = () => (
  <Section title="KLVR Recognition">
    <ul className="recog">
      {awards.map((a) => <li key={a.name}>{a.name}<span>{a.kind}</span></li>)}
    </ul>
  </Section>
);

export const Work = ({ title = "KLVR Work", slugs = workOrder }: { title?: string; slugs?: string[] }) => (
  <Section title={title}>
    <div className="row" tabIndex={0} role="group" aria-label="Projects">
      {findWork(slugs).map((p, i) => (
        <Link key={p.id} to={projectPath(p)} className="job">
          <span className="job__img"><img src={p.previewImage} alt={`${workTitles[p.slug]}, by KLVR`} width="1440" height="900" loading="lazy" /><em>View project <i>&rsaquo;</i></em></span>
          <b>{two(i + 1)}</b>
          <strong>{workTitles[p.slug]}</strong>
          <span>{tags[p.slug]}</span>
        </Link>
      ))}
    </div>
    <div className="row__more"><More to="/products">View all projects</More></div>
  </Section>
);

export const Cards = ({ title, lead, items }: { title: string; lead: string; items: Entry["parts"] }) => (
  <Section title={title}>
    <p className="cards__lead">{lead}</p>
    <div className="cards">
      {items.map((t, i) => <article key={t.title}><span>{two(i + 1)} <i>&rsaquo;</i></span><h3>{t.title}</h3><p>{t.text}</p></article>)}
    </div>
  </Section>
);

function Step({ n, step }: { n: number; step: (typeof process)[number] }) {
  const [on, setOn] = useState(0);
  return (
    <li>
      <b>{two(n)}</b>
      <h3>{step.title}</h3>
      <div>{step.tabs.map(([t], i) => <button key={t} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{t}</button>)}</div>
      {step.tabs.map(([t, text], i) => <p key={t} hidden={i !== on}>{text}</p>)}
    </li>
  );
}
export const Process = () => (
  <Section title="KLVR Process"><ol className="process">{process.map((s, i) => <Step key={s.title} n={i + 1} step={s} />)}</ol></Section>
);
export const Zigzag = () => (
  <Section title="KLVR Process">
    <ol className="zigzag">
      {steps.map(([a, b, text], i) => <li key={a}><b>{two(i + 1)}</b><h3>{a} <i>&rsaquo;</i> {b}</h3><p>{text}</p></li>)}
    </ol>
  </Section>
);

export const Faq = () => (
  <Section title="KLVR FAQ">
    <div className="faq wrap">
      {faq.map((f, i) => (
        <details key={f.q} name="faq" open={i === 0}>
          <summary><span>{two(i + 1)}.</span><strong>{f.q}</strong><i /></summary>
          <div><img src={f.img} alt="" loading="lazy" /><div>{f.a.split("\n\n").map((t) => <p key={t}>{t}</p>)}</div></div>
        </details>
      ))}
    </div>
  </Section>
);

type Sending = "ready" | "sending" | "sent" | "failed";

export function ProjectForm({ title = "Get in Touch with KLVR", as: Title = "h2" }: { title?: string; as?: "h1" | "h2" }) {
  const [picked, setPicked] = useState<string[]>([]);
  const [state, setState] = useState<Sending>("ready");
  const [mail, setMail] = useState("");
  const whatsapp = <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">send us a message on WhatsApp</a>;
  return (
    <section className="form wrap">
      <Title>{title}</Title>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const d = new FormData(form);
          const text = (k: string) => String(d.get(k) ?? "").trim();
          if (state === "sending") return;
          if (text("website")) return setState("sent"); // only a bot fills this box
          setState("sending");
          setMail(`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`New project from ${text("name")}`)}&body=${encodeURIComponent(text("message"))}`);
          sendContact({ name: text("name"), email: text("email"), message: text("message"), interests: picked })
            .then(() => { setState("sent"); form.reset(); setPicked([]); })
            .catch(() => setState("failed"));
        }}
      >
        <input name="website" className="form__trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div>
          <input name="name" required autoComplete="name" placeholder="Your name*" aria-label="Your name" />
          <input name="email" type="email" required autoComplete="email" placeholder="Your email*" aria-label="Your email" />
          <input name="message" placeholder="Your project..." aria-label="Your project" />
        </div>
        <fieldset>
          <legend>I'm interested in...</legend>
          {interests.map((t) => (
            <label key={t}>
              <input type="checkbox" checked={picked.includes(t)} onChange={() => setPicked(picked.includes(t) ? picked.filter((x) => x !== t) : [...picked, t])} />
              <span>{t}</span>
            </label>
          ))}
        </fieldset>
        <button type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send"}</button>
        <p role="status">
          {state === "sent" && <>Thank you, we have your message and we'll reply by email. If it's urgent, you can {whatsapp}.</>}
          {state === "failed" && <>Sorry, your message didn't go through. Please <a href={mail}>send it by email</a> or {whatsapp}.</>}
          {(state === "ready" || state === "sending") && <>You can also {whatsapp}.</>}
        </p>
      </form>
    </section>
  );
}
