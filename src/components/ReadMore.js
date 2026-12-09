"use client";
import { useState } from "react";

/** Shows the first paragraph; the rest opens in place. */
export default function ReadMore({ paragraphs, className = "soft" }) {
  const [open, setOpen] = useState(false);
  if (!paragraphs?.length) return null;
  const [first, ...rest] = paragraphs;
  return (
    <div className="readmore">
      <p className={className}>{first}</p>
      {open && rest.map((p) => <p key={p} className={className}>{p}</p>)}
      {rest.length > 0 && (
        <button type="button" className="readmore__btn" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}
