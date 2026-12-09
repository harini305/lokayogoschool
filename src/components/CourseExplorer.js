"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Img from "./Img";
import VideoLightbox from "./VideoLightbox";

const money = (n) => "$" + Number(n).toLocaleString("en-US");

/**
 * Signature interaction 1: an editorial list of every online course. Hover/focus on a row swaps
 * one shared circle preview (opacity crossfade); clicking opens a detail drawer (<dialog>) with
 * the promo video, highlights, a 90-days / lifetime price toggle and an Enrol button that
 * pre-fills the contact form. Drawer motion: translateX with the iOS-like drawer curve, 450ms.
 */
export default function CourseExplorer({ courses }) {
  const [hover, setHover] = useState(0);
  const [openIdx, setOpenIdx] = useState(null);
  const [life, setLife] = useState(false);
  const dlg = useRef(null);
  const course = openIdx != null ? courses[openIdx] : null;

  const open = (i) => {
    setOpenIdx(i);
    setLife(courses[i].price90 == null);
    requestAnimationFrame(() => {
      dlg.current?.showModal();
      requestAnimationFrame(() => dlg.current?.classList.add("is-open"));
    });
  };
  const close = () => {
    const d = dlg.current;
    if (!d) return;
    d.classList.remove("is-open");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => d.close(), reduce ? 0 : 300);
  };
  useEffect(() => {
    const d = dlg.current;
    const onCancel = (e) => { e.preventDefault(); close(); };
    d?.addEventListener("cancel", onCancel);
    return () => d?.removeEventListener("cancel", onCancel);
  }, []);

  return (
    <div className="explorer">
      <div className="explorer__stage" aria-hidden="true">
        <div className="explorer__frame circle">
          {courses.map((c, i) => (
            <Img key={c.key} src={c.image} alt="" sizes="(max-width: 900px) 0px, 36vw" className={`explorer__img${i === hover ? " is-on" : ""}`} />
          ))}
        </div>
        <div className="explorer__ring" />
      </div>
      <ul className="explorer__list" data-reveal-group>
        {courses.map((c, i) => (
          <li key={c.key}>
            <button
              type="button"
              className={`explorer__row${i === hover ? " is-active" : ""}`}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onClick={() => open(i)}
              aria-haspopup="dialog"
            >
              <span className="explorer__name">{c.name}</span>
              <span className="explorer__meta">{c.hours} hours</span>
              <span className="explorer__price">{c.price90 != null ? `from ${money(c.price90)}` : money(c.priceLifetime)}</span>
              <span className="explorer__more" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dlg} className="drawer" aria-labelledby="drawer-title" onClick={(e) => { if (e.target === dlg.current) close(); }}>
        {course && (
          <div className="drawer__panel">
            <button type="button" className="drawer__close" onClick={close}>Close</button>
            <div className="drawer__media">
              {course.video ? (
                <VideoLightbox video={course.video} label={course.name} className="drawer__video">
                  <Img src={course.image} alt="" sizes="(max-width: 700px) 100vw, 520px" />
                </VideoLightbox>
              ) : (
                <div className="drawer__img"><Img src={course.image} alt="" sizes="(max-width: 700px) 100vw, 520px" /></div>
              )}
            </div>
            <h2 id="drawer-title" className="drawer__title">{course.name}</h2>
            {course.tagline && <p className="drawer__tagline">{course.tagline}</p>}
            <p className="soft">{course.summary}</p>
            <ul className="spiral-list drawer__list">
              {course.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            {course.teachers?.length > 0 && <p className="small soft">Taught by {course.teachers.join(" and ")}</p>}
            <div className="drawer__buy">
              {course.price90 != null && (
                <div className="switch switch--small" role="group" aria-label="Access option">
                  <button type="button" className="switch__btn" aria-pressed={!life} onClick={() => setLife(false)}>90 days, then $4.99/mo</button>
                  <button type="button" className="switch__btn" aria-pressed={life} onClick={() => setLife(true)}>Lifetime</button>
                </div>
              )}
              <p className="drawer__price">
                {money(life || course.price90 == null ? course.priceLifetime : course.price90)}
                <span className="drawer__hours small soft">{course.hours} Yoga Alliance CE hours</span>
              </p>
              <Link
                href={`/contact?topic=online&course=${encodeURIComponent(course.name)}${life ? "&access=lifetime" : ""}`}
                prefetch={false}
                className="btn btn--primary"
              >
                Enrol in {course.name.replace(" Teacher Training", "")}
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
