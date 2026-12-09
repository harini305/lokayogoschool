import media from "@/data/media.json";

/**
 * Original-asset image. `src` is the path relative to docs/source-audit/original-assets
 * (e.g. "images/DSC_3428.jpg"); scripts/prep_media.py makes the WebP copies + manifest.
 */
export default function Img({ src, alt = "", sizes = "100vw", priority = false, className, style, ...rest }) {
  const m = media[src];
  if (!m) {
    if (process.env.NODE_ENV !== "production") console.warn("[Img] missing media:", src);
    return null;
  }
  const srcSet = m.small ? `${m.small} 800w, ${m.src} ${m.w}w` : undefined;
  return (
    <img
      src={m.src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={m.w}
      height={m.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
      className={className}
      style={style}
      {...rest}
    />
  );
}

export function mediaInfo(src) {
  return media[src] || null;
}
