"use client";
import { useState } from "react";
import DragRow from "./DragRow";

function QuoteCard({ q }) {
  const [open, setOpen] = useState(false);
  const text = q.quote.replace(/^[“"]|[”"]$/g, "");
  const long = text.length > 150;
  return (
    <figure className={`quote-card lift${open ? " is-open" : ""}`}>
      <blockquote><p className={long && !open ? "quote-card__clamp" : ""}>“{text}”</p></blockquote>
      {long && (
        <button type="button" className="readmore__btn" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? "Show less" : "Read more"}
        </button>
      )}
      <figcaption>
        <strong>{q.name}</strong>
        {q.place && <span>{q.place}</span>}
      </figcaption>
    </figure>
  );
}

/** Testimonial cards in a drag row; long quotes open in place. */
export default function Quotes({ items, label = "Graduate testimonials", max = 6 }) {
  return (
    <DragRow label={label} className="quotes">
      {items.slice(0, max).map((q, i) => <QuoteCard key={i} q={q} />)}
    </DragRow>
  );
}
