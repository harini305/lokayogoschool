import Link from "next/link";
import Img from "./Img";

/**
 * Closing CTA: a full-bleed real photo with one line, one sentence and two actions.
 * Sized together with the footer to fill the last screen (fit-footer).
 */
export default function ClosingBand({ title, text, image, alt = "", href, cta = "Apply now" }) {
  return (
    <section className="closing fit-footer" aria-labelledby="closing-title">
      <div className="closing__media fit-fill" data-unmask>
        <Img src={image} alt={alt} sizes="100vw" />
      </div>
      <div className="closing__card wrap">
        <div className="closing__inner" data-reveal>
          <h2 id="closing-title">{title}</h2>
          {text && <p>{text}</p>}
          <div className="btn-row">
            <Link href={href} prefetch={false} className="btn btn--primary">{cta}</Link>
            <Link href="/contact" prefetch={false} className="btn btn--ghost-light">Ask a question</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
