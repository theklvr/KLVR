import { Link } from "react-router-dom";
import { servicePath, services } from "../content/catalog";
import { CONTACT_EMAIL, locations, PHONE, PHONE_HREF, WHATSAPP } from "../content/home";
import { Mark } from "./Mark";

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p className="foot__big">
          Have a new project or want to work with us? <Link to="/contact">Contact us <i>&rsaquo;</i></Link>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
        <div className="foot__cols">
          <nav aria-label="Company">
            <h2>Company</h2>
            <Link to="/products">Work</Link>
            <Link to="/agency">Agency</Link>
            <Link to="/services">Services</Link>
            <Link to="/industries">Industries</Link>
            <Link to="/blog">News</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <nav aria-label="Services">
            <h2>Services</h2>
            {services.map((s) => <Link key={s.slug} to={servicePath(s)}>{s.name}</Link>)}
          </nav>
          <div>
            <h2>Locations</h2>
            {locations.map((l) => <span key={l}>{l}</span>)}
            <a href={PHONE_HREF}>{PHONE}</a>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
          <div>
            <h2>Connect</h2>
            <a href="https://x.com/theKlvr" target="_blank" rel="noopener noreferrer">X</a>
            <a href="https://tellyourstory.theklvr.com">TYS</a>
            <Link to="/careers">Careers</Link>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
        <div className="foot__end">
          <span>Copyright &copy; {new Date().getFullYear()}<br />KLVR</span>
          <span>Lagos &amp; Oklahoma City</span>
          <span>All rights reserved</span>
          <Mark />
        </div>
      </div>
    </footer>
  );
}
