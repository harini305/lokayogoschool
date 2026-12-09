"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/data/nav";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const panelRef = useRef(null);

  // close the menu on navigation
  useEffect(() => { setOpen(false); }, [pathname]);

  // lock page scroll while the mobile menu is open; Escape closes it
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; };
  }, [open]);

  // hide the header once the closing section reaches the top (so it + footer fill the screen)
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const fit = document.querySelector(".fit-footer:not(.with-header)");
      if (!fit) { setHidden(false); return; }
      const top = fit.getBoundingClientRect().top;
      setHidden(top <= 1);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [pathname]);

  const isActive = (href) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className={`site-header${hidden && !open ? " is-hidden" : ""}${open ? " is-open" : ""}`}>
      <div className="site-header__bar wrap">
        <Link href="/" prefetch={false} className="site-header__logo" aria-label="Loka Yoga School, home">
          <img src="/logo-loka.png" width="307" height="50" alt="Loka Yoga School" />
        </Link>
        <nav className="site-nav" aria-label="Main">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} prefetch={false} aria-current={isActive(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/contact?topic=200hr" prefetch={false} className="btn btn--primary site-header__cta">Apply</Link>
        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="site-header__toggle-lines" aria-hidden="true" />
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>
      <div id="mobile-menu" className="mobile-menu" ref={panelRef} hidden={!open}>
        <ul>
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} prefetch={false} onClick={() => setOpen(false)}>{item.label}</Link>
            </li>
          ))}
          <li><Link href="/contact" prefetch={false} onClick={() => setOpen(false)}>Contact</Link></li>
        </ul>
        <Link href="/contact?topic=200hr" prefetch={false} className="btn btn--primary" onClick={() => setOpen(false)}>Apply now</Link>
      </div>
    </header>
  );
}
