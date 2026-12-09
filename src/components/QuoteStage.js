"use client";
import { useState } from "react";

/** One graduate's words at a time; the name pills choose whose story is shown. */
export default function QuoteStage({ items }) {
  const [i, setI] = useState(0);
  const q = items[i];
  const text = q.quote.replace(/^[“"]|[”"]$/g, "");
  return (
    <div className="qstage">
      <figure className="qstage__card" key={i} aria-live="polite">
        <blockquote>“{text}”</blockquote>
        <figcaption><strong>{q.name}</strong>{q.place && <span>{q.place}</span>}</figcaption>
      </figure>
      <div className="qstage__names" role="group" aria-label="Choose a graduate">
        {items.map((it, k) => (
          <button key={it.name + k} type="button" className="qstage__name" aria-pressed={k === i} onClick={() => setI(k)}>
            {it.name}
          </button>
        ))}
      </div>
    </div>
  );
}
