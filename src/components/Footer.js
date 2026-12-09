import Link from "next/link";
import { FOOTER_LINKS } from "@/data/nav";
import { site, social } from "@/data/site";
import FooterFit from "./FooterFit";

export default function Footer() {
  return (
    <footer className="site-footer" id="site-footer">
      <FooterFit />
      <div className="wrap site-footer__row">
        <Link href="/" prefetch={false} className="site-footer__logo" aria-label="Loka Yoga School, home">
          <img src="/logo-loka.png" width="307" height="50" alt="Loka Yoga School" />
        </Link>
        <nav aria-label="Footer" className="site-footer__links">
          {FOOTER_LINKS.map((l) => (
            <Link key={l.href} href={l.href} prefetch={false}>{l.label}</Link>
          ))}
        </nav>
        <div className="site-footer__social">
          {social.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
          ))}
        </div>
      </div>
      <div className="site-footer__base">
        <div className="wrap site-footer__base-inner">
          <span>{site.copyright}</span>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`https://wa.me/${site.phone.replace(/\D/g, "")}`}>WhatsApp {site.phoneDisplay}</a>
          <span className="site-footer__safe">{site.safeSpace}</span>
        </div>
      </div>
    </footer>
  );
}
