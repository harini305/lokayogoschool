"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

/*
 * "Build Your Bundle" — reproduces lokayogaschool.com's own pricing script exactly
 * (COURSES / ANCH / rung() read from the live prices page, Dec 2026). Nothing is invented.
 */
const COURSES = [
  { k: "Y", n: "Yin Yoga Teacher Training", h: 50, p90: 499 },
  { k: "B", n: "Breathwork Teacher Training", h: 50, p90: 499 },
  { k: "M", n: "Meditation Teacher Training", h: 20, p90: 349 },
  { k: "P", n: "100-Hour Yoga Philosophy Training", h: 100, p90: 599 },
  { k: "X", n: "Yoga Mechanics", h: 20, p90: 349 },
  { k: "F", n: "Embodied Feminine Arts", h: 20, p90: 899 },
  { k: "D", n: "The Emotional Detox Cleanse", h: 20, p90: 349 },
  { k: "K", n: "Children & Teens Yoga Teacher Training", h: 80, p90: 599 },
  { k: "V", n: "Understanding the Vagus Nerve & Polyvagal Theory", h: 5, p90: 99 },
  { k: "A", n: "Voice Training for Yoga Teachers", h: 10, p90: 399, life: true },
];
const ANCH = [[25, 429], [40, 499], [70, 549], [100, 649], [120, 739], [140, 829], [150, 869], [200, 1099], [220, 1199], [260, 1349], [300, 1479], [340, 1559], [360, 1599]];
function rung(h) {
  if (h >= 350) return 1599;
  if (h <= 25) return 429;
  for (let i = 0; i < ANCH.length - 1; i++) {
    const [a, b] = ANCH[i], [c, d] = ANCH[i + 1];
    if (h <= c) return Math.round((b + (h - a) * (d - b) / (c - a)) / 10) * 10 - 1;
  }
  return 1599;
}
const money = (n) => "$" + n.toLocaleString("en-US");

export default function BundleCalculator() {
  const [sel, setSel] = useState({ B: true, M: true });
  const [lifeMode, setLifeMode] = useState(false);
  const picked = COURSES.filter((c) => sel[c.k]);
  const hrs = picked.reduce((a, c) => a + c.h, 0);
  const solo = picked.reduce((a, c) => a + c.p90, 0);

  const r = useMemo(() => {
    if (picked.length === 0) return { price: 0, perhr: "Select a course to begin", save: "Tick two or more courses and your saving shows here.", under: "", single: false };
    if (picked.length === 1) {
      const c = picked[0];
      if (c.life) return { price: c.p90, perhr: `${money(+(c.p90 / c.h).toFixed(2))} per CE hour`, save: "One payment, lifetime access. This course has no monthly option.", under: "One payment. Lifetime access. 7-day full refund guarantee.", single: false };
      const price = lifeMode ? c.p90 + 89 : c.p90;
      return {
        price, single: true,
        perhr: `${money(+(price / c.h).toFixed(2))} per CE hour`,
        save: lifeMode ? "Yours for life. Break-even against the monthly option at about 18 months." : "90 days of access, then $4.99 a month. Upgrade to lifetime anytime.",
        under: lifeMode ? "One payment. Lifetime access. 7-day full refund guarantee." : "Then $4.99 a month, cancel anytime. 7-day full refund guarantee.",
      };
    }
    const price = rung(hrs);
    return {
      price, single: false,
      perhr: `${money(+(price / hrs).toFixed(2))} per CE hour`,
      save: `You save ${money(solo - price)} against the 90-day prices of these ${picked.length} courses (${money(solo)}), and every package is lifetime.`,
      under: `One payment. Lifetime access to all ${picked.length} courses. 7-day full refund guarantee.`,
    };
  }, [picked, hrs, solo, lifeMode]);

  const keys = picked.map((c) => c.k).sort().join("");
  const href = `/contact?topic=online&bundle=${encodeURIComponent(picked.map((c) => c.n).join(", "))}&price=${r.price}`;

  return (
    <div className="calc">
      <fieldset className="calc__list" data-reveal-group>
        <legend className="visually-hidden">Choose your courses</legend>
        {COURSES.map((c) => (
          <label key={c.k} className={`calc__row${sel[c.k] ? " is-on" : ""}`}>
            <input type="checkbox" checked={!!sel[c.k]} onChange={(e) => setSel((s) => ({ ...s, [c.k]: e.target.checked }))} />
            <span className="calc__check" aria-hidden="true" />
            <span className="calc__name">{c.n}<small>{c.h} YACEP hours</small></span>
            <span className="calc__solo">{money(c.p90)} alone</span>
          </label>
        ))}
      </fieldset>
      <div className="calc__total" aria-live="polite">
        <p className="calc__price">{money(r.price)}</p>
        <p className="calc__hours">Your training: {hrs ? `${hrs} CE hours` : "0 hours"}</p>
        <p className="calc__perhr">{r.perhr}</p>
        {r.single && (
          <div className="switch switch--small switch--onDark" role="group" aria-label="Access option">
            <button type="button" className="switch__btn" aria-pressed={!lifeMode} onClick={() => setLifeMode(false)}>90 days</button>
            <button type="button" className="switch__btn" aria-pressed={lifeMode} onClick={() => setLifeMode(true)}>Lifetime</button>
          </div>
        )}
        <p className="calc__save">{r.save}</p>
        {picked.length > 0 ? (
          <Link href={href} prefetch={false} className="btn btn--primary calc__cta">Enrol for {money(r.price)}</Link>
        ) : (
          <span className="btn btn--primary calc__cta is-disabled" aria-disabled="true">Select a course</span>
        )}
        {r.under && <p className="small calc__under">{r.under}</p>}
        <span className="visually-hidden">{keys}</span>
      </div>
    </div>
  );
}
