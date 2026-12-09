"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";

/** Icon-only WhatsApp button: appears after the first screen, hides at the closing band + footer. */
export default function WhatsAppFloat() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const past = window.scrollY > window.innerHeight * 0.6;
      const fit = document.querySelector(".fit-footer") || document.getElementById("site-footer");
      const nearEnd = fit ? fit.getBoundingClientRect().top < window.innerHeight * 0.9 : false;
      setShow(past && !nearEnd);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [pathname]);

  return (
    <a
      className={`wa-float${show ? " is-shown" : ""}`}
      href={`https://wa.me/${site.phone.replace(/\D/g, "")}`}
      aria-label="Chat with Loka Yoga School on WhatsApp"
      tabIndex={show ? 0 : -1}
    >
      <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
        <path fill="currentColor" d="M16.04 3C9.4 3 4 8.38 4 15c0 2.12.56 4.2 1.62 6.03L4 29l8.17-1.6A12.02 12.02 0 0 0 16.04 27C22.68 27 28 21.62 28 15S22.68 3 16.04 3Zm0 21.8c-1.8 0-3.56-.48-5.1-1.4l-.37-.22-4.85.95.97-4.72-.24-.38A9.7 9.7 0 0 1 6.3 15c0-5.38 4.37-9.76 9.74-9.76 5.37 0 9.66 4.38 9.66 9.76 0 5.38-4.3 9.8-9.66 9.8Zm5.35-7.3c-.29-.15-1.73-.85-2-.95-.27-.1-.47-.15-.66.15-.2.29-.76.95-.93 1.14-.17.2-.34.22-.63.07-.29-.15-1.23-.45-2.34-1.44-.86-.77-1.45-1.72-1.62-2.01-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.51-.07-.15-.66-1.59-.9-2.17-.24-.57-.48-.49-.66-.5h-.56c-.2 0-.51.07-.78.37-.27.29-1.02 1-1.02 2.44 0 1.44 1.05 2.83 1.2 3.03.15.2 2.06 3.14 4.98 4.4.7.3 1.24.48 1.67.62.7.22 1.34.19 1.84.12.56-.08 1.73-.71 1.97-1.39.24-.68.24-1.27.17-1.39-.07-.12-.27-.2-.56-.34Z" />
      </svg>
    </a>
  );
}
