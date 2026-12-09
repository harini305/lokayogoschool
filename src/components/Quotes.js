import DragRow from "./DragRow";

/** Testimonial cards in a drag row (real quotes, name and country). */
export default function Quotes({ items, label = "Graduate testimonials" }) {
  return (
    <DragRow label={label} className="quotes">
      {items.map((q, i) => (
        <figure key={i} className="quote-card lift">
          <blockquote><p>“{q.quote.replace(/^[“"]|[”"]$/g, "")}”</p></blockquote>
          <figcaption>
            <strong>{q.name}</strong>
            {q.place && <span>{q.place}</span>}
          </figcaption>
        </figure>
      ))}
    </DragRow>
  );
}
