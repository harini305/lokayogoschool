"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import Img from "./Img";

/**
 * Home's live thing: the "square plate". A square photo with the spiral ring laid over it;
 * text tabs on the right swap the programme (photo crossfade, text, both actions).
 */
export default function ProgrammeSwitcher({ title, items }) {
  const [i, setI] = useState(0);
  const tabs = useRef([]);
  const cur = items[i];
  const onKey = (e, k) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (k + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
    setI(n); tabs.current[n]?.focus();
  };
  return (
    <section className="plate field field--mist" aria-labelledby="plate-title">
      <div className="wrap plate__grid">
        <div className="plate__photo square ringed" data-unmask>
          {items.map((it, k) => (
            <Img key={it.key} src={it.image} alt={k === i ? it.title : ""} sizes="(max-width: 900px) 92vw, 46vw" className={`plate__img${k === i ? " is-on" : ""}`} />
          ))}
        </div>
        <div className="plate__side">
          <h2 id="plate-title" className="visually-hidden">{title}</h2>
          <div className="plate__tabs" role="tablist" aria-label={title}>
            {items.map((it, k) => (
              <button
                key={it.key}
                ref={(el) => (tabs.current[k] = el)}
                type="button" role="tab" id={`plate-tab-${it.key}`}
                aria-selected={k === i} aria-controls="plate-panel" tabIndex={k === i ? 0 : -1}
                className="plate__tab" onClick={() => setI(k)} onKeyDown={(e) => onKey(e, k)}
              >
                {it.tab}
              </button>
            ))}
          </div>
          <div id="plate-panel" role="tabpanel" aria-labelledby={`plate-tab-${cur.key}`} className="plate__panel" key={cur.key}>
            <h3 className="plate__title">{cur.title}</h3>
            <p className="plate__text">{cur.text}</p>
            {cur.facts?.length > 0 && (
              <dl className="plate__facts">
                {cur.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            )}
          </div>
          <div className="plate__actions">
            <Link href={cur.href} prefetch={false} className="plate__cell plate__cell--ink">Explore {cur.tab}</Link>
            <Link href={cur.apply || "/contact"} prefetch={false} className="plate__cell plate__cell--tone">Ask about dates</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
