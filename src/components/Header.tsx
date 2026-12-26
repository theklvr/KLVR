import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { industries, industryPath, servicePath, services } from "../content/catalog";
import { CONTACT_EMAIL } from "../content/home";

const MENUS = {
  Services: { to: "/services", items: services.map((s) => ({ name: s.name, to: servicePath(s) })) },
  Industries: { to: "/industries", items: industries.map((s) => ({ name: s.name, to: industryPath(s) })) },
};
type MenuName = keyof typeof MENUS;

const Arrow = () => (
  <svg className="arrow" viewBox="0 0 8 12" width="7" height="11" aria-hidden="true">
    <path d="M1.5 1.5 6 6l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

export function Header() {
  const { pathname } = useLocation();
  const [menu, setMenu] = useState<MenuName | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMenu(null);
    setMobile(false);
  }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenu(null);
      setMobile(false);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("keydown", onKey);
    };
  }, []);

  const dark = scrolled || menu || mobile;
  return (
    <header className={`head${dark ? " head--dark" : ""}`} onMouseLeave={() => setMenu(null)}>
      <div className="wrap head__row">
        <Link to="/" className="logo" aria-label="KLVR home">KLVR.</Link>
        <nav className="head__nav" aria-label="Main">
          <Link to="/products" onMouseEnter={() => setMenu(null)}>Work</Link>
          <Link to="/agency" onMouseEnter={() => setMenu(null)}>Agency</Link>
          {(Object.keys(MENUS) as MenuName[]).map((name) => (
            <div key={name} className={`drop${menu === name ? " drop--open" : ""}`} onMouseEnter={() => setMenu(name)}>
              <Link to={MENUS[name].to}>{name}</Link>
              <button
                type="button"
                aria-label={`Show ${name.toLowerCase()}`}
                aria-expanded={menu === name}
                onClick={() => setMenu(menu === name ? null : name)}
              >
                <Arrow />
              </button>
              {menu === name && (
                <ul>
                  {MENUS[name].items.map((i) => (
                    <li key={i.to}><Link to={i.to}>{i.name}</Link></li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </nav>
        <div className="head__side" onMouseEnter={() => setMenu(null)}>
          <Link to="/blog">News</Link>
          <Link to="/careers">Careers</Link>
        </div>
        <Link to="/contact" className="pill pill--lime">Contact</Link>
        <button type="button" className="head__menu" aria-expanded={mobile} aria-controls="menu" onClick={() => setMobile(!mobile)}>
          {mobile ? "Close" : "Menu"}
        </button>
      </div>
      {menu && (
        <div className="head__panel">
          <p className="wrap">
            <span>Can't find the service you need? Write to us and we'll see how we can help. <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></span>
          </p>
        </div>
      )}
      {mobile && (
        <nav className="menu wrap" id="menu" aria-label="Mobile">
          <Link to="/products">Work</Link>
          <Link to="/agency">Agency</Link>
          {(Object.keys(MENUS) as MenuName[]).map((name) => (
            <details key={name}>
              <summary>{name} <Arrow /></summary>
              <Link to={MENUS[name].to}>All {name.toLowerCase()}</Link>
              {MENUS[name].items.map((i) => <Link key={i.to} to={i.to}>{i.name}</Link>)}
            </details>
          ))}
          <Link to="/blog">News</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      )}
    </header>
  );
}
