"use client";
import { useState } from "react";
import Img from "./Img";

/** Two portrait panels; the chosen founder widens and shows their bio (hover, focus or tap). */
export default function FounderPanels({ people }) {
  const [i, setI] = useState(0);
  return (
    <div className="fpanels">
      {people.map((p, k) => (
        <button
          key={p.name}
          type="button"
          className={`fpanel${k === i ? " is-active" : ""}`}
          aria-expanded={k === i}
          onMouseEnter={() => setI(k)}
          onFocus={() => setI(k)}
          onClick={() => setI(k)}
        >
          <Img src={p.image} alt={p.name} sizes="(max-width: 900px) 92vw, 34vw" />
          <span className="fpanel__card">
            <span className="fpanel__name">{p.name}</span>
            <span className="fpanel__role">{p.role}</span>
            <span className="fpanel__text">{p.text}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
