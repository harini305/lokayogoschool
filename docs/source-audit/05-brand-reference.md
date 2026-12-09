# Brand reference: Loka Yoga School

Each fact is marked **confirmed** (read from the site's CSS or files) or **estimated** (judged by eye or sampled from images).

## Logo

| File | Size | Notes |
|---|---|---|
| `original-assets/logos/brand/Col-Logo-Brand-1-1.png` | 307 × 50, transparent PNG | Main wordmark used in the header and footer: **LOKA ◎ YOGA** in black, with a spiral between the two words. This is the largest wordmark file on the server. |
| `original-assets/logos/brand/Loka_Yoga_Logos-09.png` | 1000 × 1000 | Spiral icon only: a white spiral on a teal-to-blue watercolour background. Source of the favicon. |
| `original-assets/logos/brand/cropped-Loka_Yoga_Logos-09-1.png` | 512 × 512 | Favicon crop of the same icon. |

- No SVG or vector logo is published on the site. The wordmark PNG is too small for a retina header, so **ask the owner for the vector logo**.
- **Logo font (estimated):** the wordmark is an image, not live text, so the font can't be read from the CSS. The letters are flared, chiselled capitals with slight stroke contrast and a pointed A, in the Optima / Friz Quadrata family. The closest open-licence match to test is **Marcellus** (Google Fonts), with **Belleza** as a second option. Confirm the real font with the owner.

## Fonts used on the site (confirmed from CSS)

| Font | Weights on the site | Where it's used | Elementor global sizes |
|---|---|---|---|
| **Cormorant Garamond** (serif) | 500, 600, 700, plus italic 500 and 700 | All headings | Primary 120px/600 · Secondary 64px/500 · 48px/600 · 42px italic 500 |
| **Inter** (sans) | 400, 500, 700 (plus 700 italic) | Body text, buttons, nav | Text 16px/400 · Lead 20px/400 (1.6) · Small 13px/500 |
| **Space Mono** (mono) | 400 | Small labels and accents | 28px and 20px |

- One Montserrat face is loaded by a plugin, not by the design.
- Self-hostable copies (all open licence) are in `original-assets/fonts/`.
- The live site uses **three** fonts and none of them matches the logo. The rebuild rule allows two fonts, one of which is the logo font, so this is a decision for Phase 2.

## Colour palette

**Confirmed: set in the site's CSS**

| Role | Hex |
|---|---|
| Primary text / primary colour | `#000000` |
| Secondary text | `#171414` |
| White surfaces | `#FFFFFF`, `#FAFAFA` |
| Light grey surfaces | `#F5F5F5`, `#EDEDED` |
| Teal accent (Elementor global) | `#13A89E` |
| Raspberry accent (Elementor global) | `#C93375` |
| Warm info-box background / border / label (blog and price boxes) | `#FBF9F6` / `#E3DED6` / `#8A7F70` |

`#4054B2` and `#23A455` are also in the Elementor globals, but they are Elementor's default colours, not brand colours.

**Estimated: sampled from the soft "ambient glow" background shapes and the logo icon**

| Colour family | Approx. hex |
|---|---|
| Teal / aqua glow | `#78B4B4` – `#8CC8C8` |
| Logo icon teal | `#489090` – `#90C0C0` |
| Sage / olive glow | `#8CA050` – `#8CB464` |
| Raspberry glow | `#A01450` – `#B42850` |
| Blush pink glow | `#F0B4B4`, `#DCA08C` |

**Look of the live site:** mostly black-on-white. Cormorant serif headings sit over large photos, with blurred colour "glow" shapes (teal, sage, raspberry, blush) behind the sections. Those shapes are in `original-assets/decorative-shapes/`.
