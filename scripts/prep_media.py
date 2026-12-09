"""Make web copies of every original asset referenced in src/ and write src/data/media.json.

Usage (from the project root):  python scripts/prep_media.py
- Scans src/**/*.js for strings like "images/X.jpg", "blog-images/X.png", "logos/...", "icons/...", "videos/X.mp4".
- Images -> public/media/<dir>/<stem>.webp (long edge <= 1920) + <stem>-800.webp (long edge 800) when larger.
- Videos -> expects re-encoded files already in public/media/videos/ (720p); records poster.
Originals are never modified (they live in docs/source-audit/original-assets, gitignored).
"""
import json, os, re, sys
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIG = os.path.join(ROOT, "docs", "source-audit", "original-assets")
PUB = os.path.join(ROOT, "public", "media")
OUT_JSON = os.path.join(ROOT, "src", "data", "media.json")
REF = re.compile(r"""["'`]((?:images|blog-images|logos/[a-z-]+|icons|decorative-shapes)/[^"'`]+?\.(?:jpe?g|png|webp|avif|gif))["'`]""", re.I)
VREF = re.compile(r"""["'`](videos/[^"'`]+?\.mp4)["'`]""", re.I)

refs, vrefs = set(), set()
for base, _, files in os.walk(os.path.join(ROOT, "src")):
    for f in files:
        if f.endswith((".js", ".jsx")):
            txt = open(os.path.join(base, f), encoding="utf-8").read()
            refs |= set(REF.findall(txt))
            vrefs |= set(VREF.findall(txt))

manifest = {}
if os.path.exists(OUT_JSON):
    try:
        manifest = json.load(open(OUT_JSON, encoding="utf-8"))
    except Exception:
        manifest = {}

missing = []
for rel in sorted(refs):
    src = os.path.join(ORIG, rel)
    if not os.path.exists(src):
        missing.append(rel)
        continue
    d, name = os.path.split(rel)
    stem = os.path.splitext(name)[0]
    outdir = os.path.join(PUB, d)
    os.makedirs(outdir, exist_ok=True)
    big = os.path.join(outdir, stem + ".webp")
    small = os.path.join(outdir, stem + "-800.webp")
    with Image.open(src) as im0:
        im = ImageOps.exif_transpose(im0)
        has_alpha = im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info)
        im = im.convert("RGBA" if has_alpha else "RGB")
        w, h = im.size
        if not os.path.exists(big):
            b = im.copy()
            b.thumbnail((1920, 1920), Image.LANCZOS)
            b.save(big, "WEBP", quality=80, method=6)
        with Image.open(big) as bi:
            bw, bh = bi.size
        has_small = max(w, h) > 1000
        if has_small and not os.path.exists(small):
            s = im.copy()
            s.thumbnail((800, 800), Image.LANCZOS)
            s.save(small, "WEBP", quality=78, method=6)
    url = "/media/" + d.replace(os.sep, "/") + "/" + stem
    manifest[rel] = {"src": url + ".webp", "small": (url + "-800.webp") if has_small else None, "w": bw, "h": bh, "ow": w, "oh": h}

for rel in sorted(vrefs):
    name = os.path.basename(rel)
    v = os.path.join(PUB, "videos", name)
    poster = name.replace(".mp4", "__poster.webp")
    if not os.path.exists(v):
        missing.append(rel)
        continue
    manifest[rel] = {"src": "/media/videos/" + name, "poster": "/media/videos/" + poster if os.path.exists(os.path.join(PUB, "videos", poster)) else None}

# drop entries no longer referenced
manifest = {k: v for k, v in manifest.items() if k in refs or k in vrefs}
json.dump(manifest, open(OUT_JSON, "w", encoding="utf-8"), indent=1, sort_keys=True)
print(f"images {len(refs)}  videos {len(vrefs)}  manifest {len(manifest)}")
if missing:
    print("MISSING:", *missing, sep="\n  ")
    sys.exit(1)
