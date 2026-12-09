import Link from "next/link";
import { SPIRAL_PATH } from "@/lib/spiralPath";

/**
 * "One word is the button": the whole raspberry band is the link. Sized with the footer to fill
 * the last screen. The Loka spiral is drawn large inside it (the mark, built large).
 */
export default function ClosingBand({ word, sentence, href }) {
  return (
    <section className="closing fit-footer" aria-label={sentence}>
      <Link href={href} prefetch={false} className="closing__link">
        <span className="closing__top">
          <span className="closing__sentence">{sentence}</span>
          <svg className="closing__arrow" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">
            <path d="M12 36 36 12M16 12h20v20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </span>
        <svg className="closing__spiral" viewBox="0 0 100 100" aria-hidden="true">
          <path d={SPIRAL_PATH} fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
        <span className="closing__word" aria-hidden="true">{word}</span>
      </Link>
    </section>
  );
}
