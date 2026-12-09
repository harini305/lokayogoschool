"use client";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

export const TOPICS = [
  { key: "200hr", label: "200hr Yoga Teacher Training, Bali" },
  { key: "100hr", label: "100hr Advanced Teacher Training, Bali" },
  { key: "hybrid", label: "Hybrid 200hr YTT, Bali immersion" },
  { key: "hybrid-au", label: "Hybrid 200hr YTT, Australia" },
  { key: "online", label: "Online course or bundle" },
  { key: "india", label: "Retreat: Awaken Your Heart, Rishikesh" },
  { key: "japan", label: "Retreat: Sakura Zen, Kyoto" },
  { key: "breathe", label: "Breathe to Lead (free intro series)" },
  { key: "other", label: "Something else" },
];

/**
 * Frontend-only enquiry form. Pre-fills its topic/details from the button that sent the visitor
 * (?topic=&date=&course=&bundle=&studio=). Sending opens WhatsApp or email with the message ready —
 * it never pretends a message was sent.
 */
export default function ContactForm() {
  const [topic, setTopic] = useState("200hr");
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const t = p.get("topic");
    if (t && TOPICS.some((x) => x.key === t)) setTopic(t);
    const bits = [];
    if (p.get("date")) bits.push(`Dates: ${p.get("date")}`);
    if (p.get("course")) bits.push(`Course: ${p.get("course")}${p.get("access") === "lifetime" ? " (lifetime access)" : ""}`);
    if (p.get("bundle")) bits.push(`Bundle: ${p.get("bundle")}${p.get("price") ? ` ($${p.get("price")})` : ""}`);
    if (p.get("studio")) bits.push(`Studio: ${p.get("studio")}`);
    if (p.get("package")) bits.push(`Package: ${p.get("package")}`);
    if (bits.length) setDetails(bits.join(" / "));
  }, []);

  const build = (form) => {
    const f = new FormData(form);
    const t = TOPICS.find((x) => x.key === f.get("topic"))?.label || "";
    return [
      `Hello Loka Yoga School,`,
      ``,
      `I'm interested in: ${t}`,
      f.get("details") ? `${f.get("details")}` : null,
      ``,
      `${f.get("message")}`,
      ``,
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      f.get("phone") ? `Phone: ${f.get("phone")}` : null,
    ].filter((l) => l !== null).join("\n");
  };

  const send = (via) => (e) => {
    const form = e.currentTarget.form;
    if (!form.reportValidity()) { setError("Please fill in your name, email and message."); return; }
    setError("");
    const text = build(form);
    const t = TOPICS.find((x) => x.key === topic)?.label || "Enquiry";
    const url = via === "whatsapp"
      ? `https://wa.me/${site.phone.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`
      : `mailto:${site.email}?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(text)}`;
    window.open(url, via === "whatsapp" ? "_blank" : "_self", "noopener");
  };

  return (
    <form className="cform" onSubmit={(e) => e.preventDefault()} noValidate={false}>
      <div className="cform__grid">
        <label className="cform__field">
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label className="cform__field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required spellCheck={false} />
        </label>
        <label className="cform__field">
          <span>Phone or WhatsApp <em className="cform__opt">(optional)</em></span>
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" />
        </label>
        <label className="cform__field">
          <span>I'm interested in</span>
          <select name="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
            {TOPICS.map((t) => <option key={t.key} value={t.key}>{t.label}</option>)}
          </select>
        </label>
        <label className="cform__field cform__field--wide">
          <span>Dates, course or package <em className="cform__opt">(optional)</em></span>
          <input name="details" type="text" value={details} onChange={(e) => setDetails(e.target.value)} />
        </label>
        <label className="cform__field cform__field--wide">
          <span>Message</span>
          <textarea name="message" rows={3} required />
        </label>
      </div>
      {error && <p className="cform__error" role="alert">{error}</p>}
      <div className="cform__actions">
        <div className="btn-row">
          <button type="button" className="btn btn--primary" onClick={send("whatsapp")}>Send on WhatsApp</button>
          <button type="button" className="btn btn--outline" onClick={send("email")}>Send by email</button>
        </div>
        <p className="small soft cform__note">Your WhatsApp or email app opens with the message ready to send.</p>
      </div>
    </form>
  );
}
