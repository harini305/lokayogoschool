"use client";
import { useEffect, useRef } from "react";

/**
 * Horizontal card row: native scroll-snap (touch/trackpad) + mouse drag with pointer capture.
 * No arrows, no library. Keyboard: the row is focusable and scrolls with arrow keys.
 */
export default function DragRow({ children, label, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let down = false, startX = 0, startLeft = 0, moved = false;
    const onDown = (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startLeft = el.scrollLeft;
      el.classList.add("is-dragging");
    };
    const onMove = (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4 && !moved) { moved = true; el.setPointerCapture(e.pointerId); }
      if (moved) el.scrollLeft = startLeft - dx;
    };
    const onUp = (e) => {
      if (!down) return;
      down = false; el.classList.remove("is-dragging");
      if (el.hasPointerCapture?.(e.pointerId)) el.releasePointerCapture(e.pointerId);
    };
    const onClick = (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("click", onClick, true);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("click", onClick, true);
    };
  }, []);
  return (
    <div className={`drag-row ${className}`} ref={ref} tabIndex={0} role="region" aria-label={label}>
      {children}
    </div>
  );
}
