"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";

/**
 * Segmented switch that controls panels anywhere below it (e.g. 200hr | 100hr on the Bali page).
 * Initial value can come from a URL param (?programme=100); changes update the URL without reload.
 * ARIA tabs pattern with arrow-key support.
 */
const Ctx = createContext(null);

export function SwitchRoot({ options, param, children }) {
  const [value, setValue] = useState(options[0].key);
  useEffect(() => {
    if (!param) return;
    const v = new URLSearchParams(window.location.search).get(param);
    if (v && options.some((o) => o.key === v)) setValue(v);
  }, [param, options]);
  const change = (v) => {
    setValue(v);
    if (param) {
      const url = new URL(window.location.href);
      url.searchParams.set(param, v);
      window.history.replaceState(null, "", url);
    }
  };
  return <Ctx.Provider value={{ value, change, options, param }}>{children}</Ctx.Provider>;
}

export function SwitchTabs({ label, className = "" }) {
  const { value, change, options, param } = useContext(Ctx);
  const refs = useRef([]);
  const onKey = (e, i) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" ? 1 : -1) + options.length) % options.length;
    change(options[n].key);
    refs.current[n]?.focus();
  };
  return (
    <div className={`switch ${className}`} role="tablist" aria-label={label}>
      {options.map((o, i) => (
        <button
          key={o.key}
          ref={(el) => (refs.current[i] = el)}
          type="button"
          role="tab"
          id={`tab-${param}-${o.key}`}
          aria-selected={value === o.key}
          tabIndex={value === o.key ? 0 : -1}
          className="switch__btn"
          onClick={() => change(o.key)}
          onKeyDown={(e) => onKey(e, i)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function SwitchPanel({ when, children, className = "" }) {
  const { value, param } = useContext(Ctx);
  const on = value === when;
  return (
    <div role="tabpanel" aria-labelledby={`tab-${param}-${when}`} hidden={!on} className={`switch-panel ${className}`}>
      {children}
    </div>
  );
}
