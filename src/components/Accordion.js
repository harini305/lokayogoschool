/**
 * Accordion of filled tiles. Native <details> with a shared `name` so one opens at a time
 * (keyboard + screen-reader support for free). The open tile turns raspberry.
 */
export default function Accordion({ items, name, render }) {
  return (
    <div className="acc">
      {items.map((it, i) => (
        <details key={i} name={name} className="acc__item">
          <summary className="acc__q">
            <span>{it.q || it.title}</span>
            <span className="acc__icon" aria-hidden="true" />
          </summary>
          <div className="acc__a">{render ? render(it) : <p>{it.a || it.text}</p>}</div>
        </details>
      ))}
    </div>
  );
}
