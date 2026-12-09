"use client";
import { useRef } from "react";
import media from "@/data/media.json";

/**
 * A poster button that opens the video in a native <dialog> (focus trap + Escape for free).
 * The video only loads when opened (preload="none").
 * Modal motion: 250ms opacity + scale(0.96) with the strong ease-out (animate skill, Modal recipe).
 */
export default function VideoLightbox({ video, label, className = "", children }) {
  const dlg = useRef(null);
  const vid = useRef(null);
  const m = media[video];
  if (!m) return null;
  const open = () => { dlg.current?.showModal(); vid.current?.play().catch(() => {}); };
  const close = () => { vid.current?.pause(); dlg.current?.close(); };
  return (
    <>
      <button type="button" className={`video-btn ${className}`} onClick={open} aria-label={`Play video: ${label}`}>
        {children || (m.poster && <img src={m.poster} alt="" loading="lazy" />)}
        <span className="video-btn__play" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M8 5.5v13l11-6.5z" /></svg>
        </span>
      </button>
      <dialog ref={dlg} className="lightbox" aria-label={label} onClose={() => vid.current?.pause()} onClick={(e) => { if (e.target === dlg.current) close(); }}>
        <div className="lightbox__inner">
          <video ref={vid} src={m.src} poster={m.poster || undefined} controls playsInline preload="none" />
          <button type="button" className="lightbox__close" onClick={close}>Close</button>
        </div>
      </dialog>
    </>
  );
}
