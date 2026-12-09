"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText);
  // exact curves from the `animate` skill
  CustomEase.create("lokaOut", "0.23,1,0.32,1");
  CustomEase.create("lokaInOut", "0.77,0,0.175,1");
}

/**
 * Site-wide reveal system (marketing surface, fires once):
 *  [data-reveal]        element fades + rises 14px
 *  [data-reveal-group]  children stagger in (50ms)
 *  [data-unmask]        the image inside settles from 1.06 scale while fading in
 * Purpose: preventing a jarring change as sections arrive. transform/opacity only.
 * Reduced motion: everything is shown immediately (CSS + here).
 * Failsafe: anything still hidden in the viewport after 2.2s is shown.
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    window.__lokaMotion = true;
    // reload / route change starts at the top unless a hash is targeted
    if (!window.location.hash) window.scrollTo(0, 0);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const show = (el) => el.classList.add("is-in");

      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        if (reduce) { show(el); return; }
        gsap.fromTo(el, { opacity: 0, y: 14 }, {
          opacity: 1, y: 0, duration: 0.7, ease: "lokaOut",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onStart: () => show(el),
        });
      });

      gsap.utils.toArray("[data-reveal-group]").forEach((group) => {
        if (reduce) { show(group); return; }
        const items = Array.from(group.children);
        gsap.fromTo(items, { opacity: 0, y: 12 }, {
          opacity: 1, y: 0, duration: 0.6, ease: "lokaOut", stagger: 0.05,
          scrollTrigger: { trigger: group, start: "top 90%", once: true },
          onStart: () => show(group),
        });
      });

      // Text reveal: headings rise line by line out of a mask, once (hero H1 on load).
      if (!reduce) {
        gsap.utils.toArray("main h1, main h2").forEach((h) => {
          if (h.closest(".visually-hidden, dialog") || h.classList.contains("visually-hidden")) return;
          const isHero = !!h.closest(".hero");
          SplitText.create(h, {
            type: "lines", mask: "lines", linesClass: "split-line", autoSplit: true,
            onSplit: (self) => gsap.from(self.lines, {
              yPercent: 105, duration: 0.9, ease: "lokaOut", stagger: 0.09, delay: isHero ? 0.25 : 0,
              scrollTrigger: isHero ? undefined : { trigger: h, start: "top 90%", once: true },
            }),
          });
        });
      }

      gsap.utils.toArray("[data-unmask]").forEach((el) => {
        const img = el.querySelector("img, video");
        if (!img || reduce) return;
        gsap.fromTo(img, { scale: 1.06, opacity: 0 }, {
          scale: 1, opacity: 1, duration: 1.1, ease: "lokaOut",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          clearProps: "transform",
        });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    const failsafe = setTimeout(() => {
      document.querySelectorAll("[data-reveal]:not(.is-in), [data-reveal-group]:not(.is-in)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.classList.add("is-in");
          gsap.set(el.hasAttribute("data-reveal-group") ? el.children : el, { opacity: 1, y: 0 });
        }
      });
    }, 2200);

    return () => {
      clearTimeout(failsafe);
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
