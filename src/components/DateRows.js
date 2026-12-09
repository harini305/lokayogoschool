"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

/** Training dates that label themselves (next / upcoming / completed) from today's date. */
export default function DateRows({ dates, cta = "Apply", note, grid = false, extra = null }) {
  const [today, setToday] = useState(null);
  useEffect(() => { setToday(new Date().toISOString().slice(0, 10)); }, []);
  const nextIdx = today ? dates.findIndex((d) => d.start && d.start >= today) : -1;
  return (
    <div className="dates">
      <ul className={`dates__list${grid ? " dates__list--grid" : ""}`} data-reveal-group>
        {dates.map((d, i) => {
          const past = today && d.end && d.end < today;
          const status = d.status || (past ? "Completed" : i === nextIdx ? "Next training" : null);
          return (
            <li key={d.label} className={`dates__row${past ? " is-past" : ""}${i === nextIdx ? " is-next" : ""}`}>
              <span className="dates__label">{d.label}</span>
              {status && <span className="dates__status">{status}</span>}
              {!past && d.status !== "Sold out" && (
                <Link href={d.href} prefetch={false} className="btn btn--outline dates__btn">{cta}</Link>
              )}
            </li>
          );
        })}
        {extra && <li className="dates__row dates__extra">{extra}</li>}
      </ul>
      {note && <p className="small soft dates__note">{note}</p>}
    </div>
  );
}
