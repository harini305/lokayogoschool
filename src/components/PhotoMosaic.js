"use client";
import { useRef, useState } from "react";
import Img, { mediaInfo } from "./Img";

/** Equal-size photo tiles with a lightbox (<dialog>), keyboard arrows move between photos. */
export default function PhotoMosaic({ photos, label = "Photo gallery", columns = 3 }) {
  const dlg = useRef(null);
  const [idx, setIdx] = useState(0);
  const open = (i) => { setIdx(i); dlg.current?.showModal(); };
  const go = (d) => setIdx((i) => (i + d + photos.length) % photos.length);
  const cur = photos[idx];
  const info = cur ? mediaInfo(cur.src) : null;
  return (
    <>
      <ul className="mosaic" style={{ "--cols": columns }} data-reveal-group>
        {photos.map((p, i) => (
          <li key={p.src}>
            <button type="button" className="mosaic__tile zoom" onClick={() => open(i)} aria-label={`Open photo: ${p.alt || p.caption || label}`}>
              <Img src={p.src} alt={p.alt || ""} sizes="(max-width: 700px) 50vw, 33vw" />
              {p.caption && <span className="mosaic__cap">{p.caption}</span>}
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dlg}
        className="lightbox lightbox--photo"
        aria-label={label}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        onClick={(e) => { if (e.target === dlg.current) dlg.current.close(); }}
      >
        <div className="lightbox__inner">
          {info && <img src={info.src} width={info.w} height={info.h} alt={cur.alt || ""} />}
          <div className="lightbox__bar">
            <span>{cur?.caption || cur?.alt}</span>
            <span className="lightbox__nav">
              <button type="button" onClick={() => go(-1)}>Previous</button>
              <button type="button" onClick={() => go(1)}>Next</button>
              <button type="button" onClick={() => dlg.current?.close()}>Close</button>
            </span>
          </div>
        </div>
      </dialog>
    </>
  );
}
