"use client";
import { useState } from "react";
import Img from "./Img";

/**
 * Portrait card that turns over to show the bio (hover on desktop, tap / Enter anywhere).
 * Keeps pages short: the bio is one action away instead of a block of text.
 */
export default function RevealCard({ name, role, bio, image }) {
  const [open, setOpen] = useState(false);
  return (
    <article className={`reveal-card${open ? " is-open" : ""}`}>
      <button type="button" className="reveal-card__btn" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <span className="reveal-card__photo"><Img src={image} alt="" sizes="(max-width: 900px) 84vw, 25vw" /></span>
        <span className="reveal-card__bio" aria-hidden={!open}>
          <span className="reveal-card__bio-text">{bio}</span>
        </span>
        <span className="reveal-card__cap">
          <span className="reveal-card__name">{name}</span>
          {role && <span className="reveal-card__role">{role}</span>}
          <span className="reveal-card__hint">{open ? "Show photo" : "Read bio"}</span>
        </span>
      </button>
    </article>
  );
}
