# Loka Yoga School: source content and assets

Source: https://lokayogaschool.com/ (WordPress + Elementor), captured 9 Dec 2026.
This was the content and asset capture only. No code was written, nothing was redesigned, and nothing was pushed or deployed.

## What's in this folder

| Path | What it holds |
|---|---|
| `content/` | Every page's text, copied word for word with typos kept, one Markdown file per page in page order. Image links point to the local files. |
| `content/INDEX.md` | List of every content file. |
| `content/global/` | Header and navigation (with the announcement bar), footer, and the 3 popups. |
| `original-assets/images/` | 321 page photos, at the highest resolution the server has. |
| `original-assets/blog-images/` | 332 images used only in blog posts. |
| `original-assets/videos/` | Course promo videos as MP4, with a 1920px poster frame for each. |
| `original-assets/logos/brand/` | Wordmark, spiral icon and favicon. |
| `original-assets/logos/press-accreditation/` | "As seen on" press logos, Yoga Alliance badges and similar. |
| `original-assets/decorative-shapes/` | The blurred colour glow shapes used behind sections. |
| `original-assets/icons/` | Small icons. |
| `original-assets/fonts/` | Cormorant Garamond, Inter and Space Mono as woff2 (open licence). |
| `assets-by-page.md` | For every main page, the images in each section, in order. |
| `04-assets-manifest.csv` | Every file with its size, pages, section, alt text and original URL. |
| `02-page-inventory.md` | Every route, with section, word and image counts. |
| `05-brand-reference.md` | Logo, fonts and colour palette. |
| `data/` | Structured JSON: all content, asset references, videos and statistics. |
| `raw-html/`, `raw-css/` | Untouched copies of the live HTML and CSS, kept as evidence. |

## Coverage

- **Fully captured (142 routes):**
  - 30 main pages
  - 77 blog posts, including 8 live posts that aren't in the sitemap
  - 8 blog category pages
  - 26 checkout pages, which hold the prices
  - 1 login page
- **Not saved:**
  - 10 old URLs that redirect to pages already captured.
  - `/hybrid-ytt-australia-enrol/`, which returns **403 Forbidden** on the live site.
- **Not verified:**
  - Logged-in course areas (LearnDash / MemberPress).
  - Form submissions.
  - The AI chat widget.
  - Live counters filled by scripts (the "students since 2020" figure).
- **No screenshots were taken.**

## Videos (9 MP4s, about 297 MB, each with a poster frame)

| File | Resolution | Length | Used on |
|---|---|---|---|
| 200-hour-yoga-teacher-training__stream-a29ed5f6.mp4 | 1920×1080 | 3:04 | 200hr YTT, Hybrid 200hr, Hybrid Australia |
| online-yoga-philosophy-course__stream-95afa88b.mp4 | 1920×1080 | 5:23 | Yoga Philosophy |
| online-voice-training-for-yoga-teachers__stream-2cc13954.mp4 | 1920×1080 | 4:06 | Voice Training |
| online-meditation-training__stream-50b1f6cd.mp4 | 1920×1080 | 0:54 | Meditation |
| online-yoga-mechanics__stream-fa693e0e.mp4 | 1280×720 | 3:05 | Yoga Mechanics |
| kids-yoga-teacher-training__stream-c25d7f93.mp4 | 1280×720 | 3:03 | Kids Yoga |
| online-breathwork-training__stream-50293099.mp4 | 1280×720 | 1:33 | Breathwork |
| online-yin-yoga-teacher-training__stream-120c7942.mp4 | 1280×720 | 2:28 | Yin (Cloudflare copy) |
| online-yin-yoga-teacher-training__videopress-mD3HlXSd.mp4 | 1280×720 | 2:28 | Yin (the VideoPress copy that's actually shown on the page; likely the same video) |

Total in `original-assets/`: **746 files, about 630 MB.**

## Main pages (30)

- **Home**
- **In-person and hybrid trainings:**
  - 200hr YTT Bali
  - 100hr YTT Bali
  - Hybrid 200hr YTT
  - Hybrid 200hr YTT Australia
- **Online courses (11):**
  - Breathwork
  - Yin
  - Meditation
  - Yoga Philosophy (100hr)
  - Yoga Mechanics
  - Embodied Feminine Arts
  - Kids Yoga
  - The Emotional Detox (Cleanse Yoga)
  - Vagus Nerve / Polyvagal
  - English for Yoga Teachers
  - Voice Training (linked in the menu but missing from the sitemap)
- **Free course:** Breathe to Lead
- **Retreats:** India (Rishikesh) and Japan (Kyoto)
- **About:** About Loka, Founders (Taryn and Yann), Teachers, Shala
- **Prices:** Online prices and Hybrid prices
- **Blog index**
- **Forms:** Contact, Apply, Retreat application, Ambassadors (affiliate sign-up)

## Contact details (as shown on the site)

- **Email:** admin@lokayogaschool.com
- **Phone / WhatsApp:** +62 811 3800 1673
- **Location:** Kedungu, Bali, Indonesia
- **Social:** YouTube @lokayogaschool and Pinterest lokayogaschool. The founders' personal Instagram, Facebook and LinkedIn are linked from their bios.

## Issues and questions for the owner

1. **The logo is only 307 × 50px**, and there's no SVG on the site. Ask for the vector logo and the name of the logo font.
2. **Low-resolution photos.**
   - 100 of the 311 unique page photos are under 800px on the long edge.
   - The founder and instructor cards are only 380 × 250.
   - The Instagram-style grid uses 400 × 500 WhatsApp images.
   - Many "feature" images are about 570 × 552.
   - Ask for HD originals of these.
3. **Live prices depend on a time-limited sale** ("END OF YEAR SALE: $200 OFF … CELEBRATE200"). Confirm the regular prices.
4. **One broken image:** a background in the blog post template returns 404 from Cloudflare Images (`9cf814e7…`).
5. **The student count is loaded live** from the site's own API, so no static number could be captured.
6. **The Australia enrolment page returns 403.**
7. **Pages missing from the sitemap:**
   - 8 blog posts that are live but not in the sitemap.
   - The Voice Training course page.

## Services the site depends on

- **Course sales:** MemberPress checkout with Stripe (coupon codes) and LearnDash for the online courses.
- **Forms:** Elementor forms for newsletter, contact and applications, with ConvertKit for email.
- **AI chat widget:** MxChat.
- **Images:** Cloudflare Images.
- **Video:** Cloudflare Stream, plus one VideoPress video.
- **Testimonials:** a YouTube playlist.
- **Maps:** Google Maps links.
