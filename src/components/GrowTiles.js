import Img from "./Img";

/** "Tiles that grow": order carried by size, no numbers. Each tile holds a real photo of that stage. */
export default function GrowTiles({ title, lead, steps }) {
  return (
    <section className="grow wrap" aria-label={title}>
      <ol className="grow__row" data-reveal-group>
        <li className="grow__head">
          <h2>{title}</h2>
          {lead && <p className="soft">{lead}</p>}
        </li>
        {steps.map((s, i) => (
          <li key={s.title} className={`grow__step grow__step--${i + 1}`}>
            <div className="grow__tile zoom">
              {s.image && <Img src={s.image} alt={s.alt || ""} sizes="(max-width: 900px) 100vw, 40vw" />}
            </div>
            <h3>{s.title}</h3>
            <p className="soft">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
