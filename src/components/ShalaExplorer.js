"use client";
import { useState } from "react";
import Link from "next/link";
import Img from "./Img";

/**
 * Home "Our Space" explorer: pick a feature of the shala (hover, focus or tap) and the large
 * photo crossfades to that view; the active feature opens to show its line.
 */
export default function ShalaExplorer({ title, lead, features, inset }) {
  const [i, setI] = useState(0);
  return (
    <section className="wrap shalax" aria-labelledby="shalax-title">
      <div className="shalax__side" data-reveal>
        <h2 id="shalax-title">{title}</h2>
        <p className="lead">{lead}</p>
        <ul className="shalax__list">
          {features.map((f, k) => (
            <li key={f.title}>
              <button
                type="button"
                className={`shalax__item${k === i ? " is-active" : ""}`}
                aria-expanded={k === i}
                onMouseEnter={() => setI(k)}
                onFocus={() => setI(k)}
                onClick={() => setI(k)}
              >
                <span className="shalax__name">{f.title}</span>
                <span className="shalax__text">{f.text}</span>
              </button>
            </li>
          ))}
        </ul>
        <Link href="/about#shala" prefetch={false} className="btn btn--outline">Explore the shala</Link>
      </div>
      <div className="shalax__stage" data-unmask>
        {features.map((f, k) => (
          <Img key={f.title} src={f.image} alt={k === i ? f.alt : ""} sizes="(max-width: 900px) 92vw, 56vw" className={`shalax__img${k === i ? " is-on" : ""}`} />
        ))}
        <div className="shalax__inset circle"><Img src={inset.src} alt={inset.alt} sizes="200px" /></div>
      </div>
    </section>
  );
}
