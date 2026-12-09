"use client";
import { useRef, useState } from "react";

/** Pill tabs (ARIA tabs, arrow keys). Panels are passed in as content nodes. */
export default function Tabs({ items, label, className = "" }) {
  const [i, setI] = useState(0);
  const refs = useRef([]);
  const id = label.replace(/\W+/g, "-").toLowerCase();
  const onKey = (e, k) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (k + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
    setI(n); refs.current[n]?.focus();
  };
  return (
    <div className={`tabs ${className}`}>
      <div className="switch tabs__list" role="tablist" aria-label={label}>
        {items.map((it, k) => (
          <button
            key={it.label}
            ref={(el) => (refs.current[k] = el)}
            type="button" role="tab" id={`${id}-tab-${k}`} aria-controls={`${id}-panel-${k}`}
            aria-selected={k === i} tabIndex={k === i ? 0 : -1}
            className="switch__btn" onClick={() => setI(k)} onKeyDown={(e) => onKey(e, k)}
          >
            {it.label}
          </button>
        ))}
      </div>
      {items.map((it, k) => (
        <div key={it.label} role="tabpanel" id={`${id}-panel-${k}`} aria-labelledby={`${id}-tab-${k}`} hidden={k !== i} className="tabs__panel">
          {it.content}
        </div>
      ))}
    </div>
  );
}
