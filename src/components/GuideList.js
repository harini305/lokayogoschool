"use client";
import { useState } from "react";
import Link from "next/link";
import Img from "./Img";

/** Editorial list; hovering/focusing a row swaps one shared circle preview (opacity crossfade). */
export default function GuideList({ items, intro, className = "" }) {
  const [i, setI] = useState(0);
  return (
    <div className={`guides ${className}`}>
      <div className="guides__stage">
        {intro}
        <div className="guides__frame circle" aria-hidden="true">
          {items.map((it, k) => (
            <Img key={it.href} src={it.image} alt="" sizes="(max-width: 900px) 0px, 30vw" className={`guides__img${k === i ? " is-on" : ""}`} />
          ))}
        </div>
      </div>
      <ul className="guides__list" data-reveal-group>
        {items.map((it, k) => (
          <li key={it.href}>
            <Link href={it.href} prefetch={false} className={`guides__row${k === i ? " is-active" : ""}`} onMouseEnter={() => setI(k)} onFocus={() => setI(k)}>
              <span className="guides__cat">{it.category}</span>
              <span className="guides__title">{it.title}</span>
              <span className="guides__excerpt">{it.excerpt}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
