"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import Img from "./Img";

/**
 * Home hero: a giant circle "window" (the Loka spiral's outer coil) cropped by the viewport,
 * holding a slow crossfade of real photos. A raspberry ring overlaps it: Science meets Spirituality.
 * Motion: one shutter reveal on load (the site's loud moment) + Ken Burns on ONE wrapper,
 * opacity-only crossfades with sine.inOut (no shake). Reduced motion: no zoom, no shutter.
 */
export default function Hero({ title, lead, images, actions = [], facts = [] }) {
  const frameRef = useRef(null);
  const zoomRef = useRef(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = requestAnimationFrame(() => frame.classList.add("is-in"));
    const imgs = Array.from(frame.querySelectorAll(".hero__img"));

    const ctx = gsap.context(() => {
      gsap.set(imgs, { opacity: (i) => (i === 0 ? 1 : 0), zIndex: (i) => (i === 0 ? 2 : 1) });
      if (!reduce) {
        gsap.fromTo(zoomRef.current, { scale: 1 }, { scale: 1.04, duration: 9, ease: "sine.inOut", yoyo: true, repeat: -1, force3D: true });
      }
      if (imgs.length > 1 && !reduce) {
        const tl = gsap.timeline({ repeat: -1 });
        imgs.forEach((img, i) => {
          const next = imgs[(i + 1) % imgs.length];
          tl.to({}, { duration: 4.6 })
            .set(next, { zIndex: 3 })
            .to(next, { opacity: 1, duration: 1.6, ease: "sine.inOut" })
            .set(img, { opacity: 0, zIndex: 1 })
            .set(next, { zIndex: 2 });
        });
      }
    }, frame);

    const onVis = () => (document.hidden ? gsap.globalTimeline.pause() : gsap.globalTimeline.resume());
    document.addEventListener("visibilitychange", onVis);
    return () => { cancelAnimationFrame(id); document.removeEventListener("visibilitychange", onVis); ctx.revert(); };
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__text wrap">
        <div className="hero__copy">
          <h1 id="hero-title">{title}</h1>
          <p className="hero__lead">{lead}</p>
          <div className="btn-row hero__actions">
            {actions.map((a, i) => (
              <Link key={a.href} href={a.href} prefetch={false} className={`btn ${i === 0 ? "btn--primary" : "btn--outline"}`}>{a.label}</Link>
            ))}
          </div>
        </div>
        {facts.length > 0 && (
          <dl className="hero__facts">
            {facts.map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
        )}
      </div>
      <div className="hero__visual" aria-hidden="false">
        <div className="hero__ring hero__ring--teal" aria-hidden="true" />
        <div className="hero__frame" ref={frameRef}>
          <div className="hero__settle">
            <div className="hero__zoom" ref={zoomRef}>
              {images.map((im, i) => (
                <Img key={im.src} src={im.src} alt={im.alt} priority={i === 0} sizes="(max-width: 900px) 120vw, 66vw" className="hero__img" />
              ))}
            </div>
          </div>
        </div>
        <div className="hero__ring hero__ring--raspberry" aria-hidden="true" />
      </div>
    </section>
  );
}
