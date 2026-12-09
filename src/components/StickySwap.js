"use client";
import { useEffect, useRef, useState } from "react";
import Img from "./Img";

/**
 * Signature interaction: a sticky circle "window" whose photo crossfades as each row of the list
 * crosses the middle of the screen. Rows without their own photo keep the previous one.
 * Purpose: spatial consistency — the picture follows what you are reading.
 * Crossfade = opacity only (600ms ease). On narrow screens each photo sits inline with its row.
 */
export default function StickySwap({ items, label, className = "" }) {
  const [active, setActive] = useState(0);
  const rows = useRef([]);
  const imageIndex = [];
  let last = 0;
  items.forEach((it, i) => { if (it.image) last = i; imageIndex[i] = last; });
  const photos = items.map((it, i) => ({ i, image: it.image, alt: it.alt })).filter((p, k, arr) => p.image && arr.findIndex((q) => q.image === p.image) === k);
  const shownImage = items[imageIndex[active]]?.image;

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(Number(e.target.dataset.i)); });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, [items.length]);

  return (
    <div className={`swap ${className}`}>
      <div className="swap__stage" aria-hidden="true">
        <div className="swap__frame circle">
          {photos.map((p) => (
            <Img key={p.image} src={p.image} alt="" sizes="(max-width: 900px) 90vw, 42vw" className={`swap__img${p.image === shownImage ? " is-on" : ""}`} />
          ))}
        </div>
        <div className="swap__ring" />
      </div>
      <ol className="swap__list" aria-label={label}>
        {items.map((it, i) => (
          <li
            key={i}
            data-i={i}
            ref={(el) => (rows.current[i] = el)}
            className={`swap__row${i === active ? " is-active" : ""}`}
          >
            {it.head && <span className="swap__time">{it.head}</span>}
            <span className="swap__session">{it.text}</span>
            {it.image && (
              <div className="swap__inline circle">
                <Img src={it.image} alt={it.alt || ""} sizes="80vw" />
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
