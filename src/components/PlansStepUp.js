import Link from "next/link";
import Img from "./Img";

/**
 * "Plans that step up": price tiles whose heights rise like a bar chart, so the bigger plan is
 * literally bigger. Each tile has its own flat colour; the bottom strip is the button.
 */
export default function PlansStepUp({ title, lead, plans, id, step = true }) {
  return (
    <section className={`plans wrap${step ? " plans--step" : " plans--even"}`} id={id} aria-labelledby={id ? `${id}-title` : undefined}>
      <div className="plans__head" data-reveal>
        <h2 id={id ? `${id}-title` : undefined}>{title}</h2>
        {lead && <p className="soft">{lead}</p>}
      </div>
      <ul className="plans__row" data-reveal-group>
        {plans.map((p, i) => (
          <li key={p.name} className={`plan plan--${i + 1}${p.popular ? " is-popular" : ""}`}>
            <div className="plan__body">
              <h3>{p.name}</h3>
              <p className="plan__price">{p.price}</p>
              {p.meta && <p className="plan__meta">{p.meta}</p>}
              <ul className="spiral-list plan__items">
                {p.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
              {p.note && <p className="plan__note">{p.note}</p>}
            </div>
            {p.image && <div className="plan__img"><Img src={p.image} alt={p.imageAlt || ""} sizes="(max-width: 900px) 92vw, 30vw" /></div>}
            <Link href={p.href} prefetch={false} className="plan__cta">
              <span>{p.cta}</span>
              {p.popular ? <span className="plan__badge">Most popular</span> : <span className="plan__arrow" aria-hidden="true" />}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
