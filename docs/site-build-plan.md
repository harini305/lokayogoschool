# Site build plan: Loka Yoga School

Built from the captured source in `docs/source-audit/`. Nothing has been built yet. **Reply "start Phase 2" to build this plan.**

## 1. The site in one paragraph

Loka Yoga School is a Yoga Alliance RYS 200 school in Kedungu, Bali, running since 2016. Its motto is "Where Science Meets Spirituality", and it's run by Taryn (E-RYT 500, philosophy) and Yann (anatomy, with a cardiac-surgery and paramedic background).

It sells:
- residential 200hr and 100hr teacher trainings in a rice-field shala;
- a Hybrid 200hr (180 hours online plus 5 days in Bali, or at an Australian partner studio);
- 11 online courses;
- retreats in Rishikesh and Kyoto.

Visitors are mostly international women aged 25–45 deciding on a teacher training. **The one action the site must drive is applying for a teacher training.** The second is enrolling in an online course.

## 2. Pages to build (8 + 404)

The source has 30 main pages, 77 blog posts and 26 checkout pages. Thin and related pages are merged into 8.

| Route | Page | Merges these source pages |
|---|---|---|
| `/` | Home | home |
| `/teacher-training-bali` | Bali YTT: 200hr + 100hr, switched by tabs | 200-hour YTT, 100-hour YTT |
| `/hybrid-teacher-training` | Hybrid 200hr, with a Bali / Australia switch | hybrid-200hr-ytt, yoga-teacher-training-australia, hybrid prices |
| `/online-courses` | 11 courses, bundles, bundle calculator, free series | 11 online course pages, online prices, breathe-to-lead, 22 checkout pages (their prices) |
| `/retreats` | India + Japan | retreat-india, retreat-japan |
| `/about` | Story, founders, teachers, shala, values | about-loka, about-founders, about-teachers, about-shala |
| `/journal` + 6 articles | Curated journal | blog (6 of 77 posts) |
| `/contact` | One enquiry/apply form with topics | contact, apply, retreat-application-form |

**Dropped, and why:**
- **Login / my-account:** the online school runs on an external platform (LearnDash / MemberPress).
- **Ambassadors sign-up:** an internal affiliate tool.
- **Checkout pages:** their prices move onto the course and price sections, and every Buy or Enrol button pre-fills the on-site form.
- **8 blog category pages and 71 posts.**
- **The offer bar, newsletter popup and AI chat widget:** they need a backend, and your rules say no offer bar.

**Navigation:**
- Six links: Bali YTT · Hybrid YTT · Online Courses · Retreats · About · Journal.
- A raspberry **Apply** pill at the right, linking to `/contact?topic=…`.
- No mega menu.
- Every button stays on the site.

## 3. Theme decision: "The Loka Spiral"

**Idea:**
- The spiral in Loka's logo stands for the inward turn of practice.
- It becomes the one motif that runs the whole site: the circular "window" every key photo is seen through, the ring laid over square photos, the pill shape of every button, the tiny spiral bullet in lists, and the giant mark in the closing band.
- The motto supplies a real pair: Science and Spirituality become two overlapping rings, teal and raspberry, which meet in the hero.
- Another Bali school couldn't use this idea, because the spiral is Loka's.

The direction was dealt by `design-taste-frontend` ("One motif") and adapted to your rules.

**Palette:**

| Token | Hex | Role |
|---|---|---|
| `--ink` | `#171414` | All text (from the site's own CSS) |
| `--ink-soft` | `#4A4F4E` | Secondary text (AA on white) |
| `--ground` | `#FFFFFF` | Main background, like the white shala |
| `--mist` | `#EEF4F2` | Alternate light sections (a pale tint of the spiral teal) |
| `--lagoon` | `#0E4F4C` | Deep panels and the footer, with white text (9.4:1) |
| `--spiral` | `#13A89E` | The motif: rings, large flat shapes, focus rings (brand global colour; not used for small text) |
| `--raspberry` | `#C93375` | The one accent: primary buttons, the closing band, open FAQ tile (white text 5.0:1, brand global colour) |

The direction is flat, so there are no gradients and no shadows at rest. The old blurred "glow" shapes aren't used.

**Fonts (two):**
- **Marcellus** for headings and the giant closing word. Its flared, chiselled capitals are the closest open-licence match to the LOKA ◎ YOGA wordmark (estimated, see owner questions).
- **Urbanist** for body and UI, a geometric face whose round bowls echo the spiral.
- Both are self-hosted. Cormorant, Inter and Space Mono from the old site are dropped (three fonts, none of them the logo's).

**Image shapes, and nothing else:**
- the circle window;
- a square photo with an offset teal ring;
- the pill.

One corner radius (6px) is used everywhere else.

**Header:**
- White, with no border line, generous at about 84px.
- The original logo PNG on the left, the nav, and the Apply pill.
- Hides at the footer.
- On mobile, a menu button opens a full panel that closes on click.

**Footer:**
- Lagoon green and compact (about 100px or less).
- The white logo, one row of links, email, WhatsApp, Kedungu Bali, YouTube and Pinterest.
- A thin base line: "Copyright © 2026 Loka Yoga School" and "Our school is a LGBTQIA+ Safe Space".

A floating WhatsApp icon hides at the footer.

## 4. Section plan for each page

Every page sets its hero to 100svh, keeps 32px between sections, and ends with a closing band that fits one screen together with the footer. No two neighbouring sections share a layout.

### Home `/`

1. **Hero (100svh).** On white ground, a giant circle about 120vh across enters from the right, cropped by the screen.
   - Inside the circle, a slow Ken Burns crossfade runs through `DSC_0418_1` (the empty shala at golden hour), `DSC_3567` (a class with arms raised), `YC_09458` (a teacher adjusting) and `DSC_8860` (graduates around the flower mandala).
   - A raspberry ring overlaps the circle by a quarter: Science meets Spirituality.
   - On the left: the H1 "Transform Your Life with Loka Yoga School", one line of real copy, an **Explore Bali YTT** button and an **Online courses** outline button.
   - A key-facts strip sits at the bottom: Yoga Alliance RYS 200 / Since 2016 / Kedungu, Bali / ★ 4.9 from 303 Google reviews.
   - *Interaction:* the circle opens with a one-time "shutter" reveal (the page's loud moment).
2. **What Loka means.** A large statement of 36px or less on three lines: "Loka: 'world', 'universe'… 'a state of light'". Three small circle photos sit inline between the words (shala, practice, Rishikesh).
3. **Programme switcher.** A square photo with a teal ring overlay. On the right, tabs: **200hr Bali · 100hr Advanced · Hybrid · Online · Retreats**. Each tab shows a title, a 34-character-wide description, and two action cells (Explore / Apply).
   - *Interaction:* this is the page's live thing. The tabs swap the photo, text and links, and work with keyboard and arrow keys.
4. **Meet our founders.** A deep lagoon panel inset from the page edges, holding the circle-masked photo of Taryn and Yann (`YC_08801`, 2500px) cropped by the panel's bottom edge. Short real bios for TARYN and YANN, and an **About Loka** button.
5. **Our Space: Bali Yoga Shala.** Three photos in the motif shapes (circle, ringed square, pill): `DSC_0616_1`, `DSC_0499_1` and `DSC_0409_1-1`. Beside them, the real description: rice fields, ocean views, floor-to-ceiling windows.
   - *Interaction:* the photos lift and zoom slightly on hover.
6. **Hear it directly from our graduates.** One featured quote set large, plus a drag carousel of 6 testimonial cards (name and country) and a **Watch the 200hr film** video lightbox. Below them sits a static "As seen on" logo row: Honeycombers, Yoga Alliance, Just One Way Ticket, Jetset Christina.
7. **Most-read guides.** An editorial list of 3 journal articles. Hovering a row swaps one shared circle preview photo.
8. **Closing band.** A full raspberry band where the giant Marcellus word **APPLY** is itself the link. A line top-left: "Live your dream: next 200hr YTT starts 3 July 2027". Sized together with the footer to fill the last screen.

### Bali YTT `/teacher-training-bali`

1. **Compact text heading.** No image. The H1 "Yoga Teacher Training in Bali", one line, and the **200hr | 100hr Advanced** switch. The switch drives the programme-specific content below it.
2. **Overview.** A ringed square photo (`DSC_3428`) beside the key facts. For the 200hr: 28 days residential, maximum 16 students, 216 contact hours, Yoga Alliance RYS 200, Kedungu. The 100hr shows its own facts.
3. **A day at Loka** (signature interaction 2).
   - On the left, a sticky circle photo crossfades as you scroll down the real daily schedule on the right: 6:30am practice → 9:30am anatomy → 11am techniques → 2pm philosophy → 4pm techniques, with the meals in between.
   - Below it: "9 contact hours a day, 6 days a week…".
   - On phones, each photo sits inline with its row.
4. **Curriculum** (pin method). A pinned panel holds the heading, a circle photo (`DSC_3446`) and an Apply button. Beside it, an accordion of filled tiles (one open at a time, the open tile turns raspberry), built from the real module list.
5. **Dates & prices.** Two package cards:
   - YTT with meals: **$2,800**, early bird (regular $3,999).
   - Complete with private ensuite room: **$3,500** (regular $5,600).

   Below them, 2027 date rows (3 – 30 July · 4 Sep – 1 Oct · 30 Oct – 26 Nov), each with an **Apply** button that pre-fills the form with programme and date. The 100hr shows **$1,999** with May 18 – 30 and Nov 9 – 21, plus the graduate-discount note. Past dates label themselves automatically.
6. **Your instructors.** Circle portraits of Taryn, Yann and Stella, with a ring that draws in on hover. Links to About.
7. **Accommodation & shala.** A mosaic of equal tiles from the HD room photos (Garden, Panoramic and Pool View rooms, all 2048–2560px) with a lightbox, plus the shala's key features.
8. **Graduates + FAQ.** The 200hr film lightbox and testimonial cards, then the FAQ in the pin method: a sticky heading on the left, 8 filled-tile questions on the right.
9. **Closing band: APPLY.**

### Hybrid YTT `/hybrid-teacher-training`

1. **Compact heading.** "Hybrid 200hr Yoga Teacher Training", "180 hours online + 5 days in person", and a **Bali | Australia** switch.
2. **How it works** as "tiles that grow": three tiles rising in height (Enrol and start today → Study at your own pace → Five days in Bali, or "Finish at your local studio" when Australia is selected). No numbers; the growing size shows the order.
3. **What's inside your 180 hours online.** A split with the module accordion, and the "Same certificate. Same curriculum. Same teachers." line.
4. **Three ways to join** as "plans that step up": tiles whose heights rise like a bar chart.
   - Online Component **$999**
   - Hybrid 200hr YTT **$1,999** (most popular)
   - Hybrid Complete **$2,499**

   Below them, a note that the $999 is credited in full when you upgrade.
5. **Where you finish.**
   - *Bali:* 2027 immersion date chips (4–9 Apr, 2–7 May, 13–18 Jun, 8–13 Aug, 5–10 Sep, 3–8 Oct, 7–12 Nov), each pre-filling the form.
   - *Australia:* the partner studios grouped by state (Twisting Peacock Yoga in Perth, Essential Yoga in Busselton, Nana Glen Yoga, Sol Samadhi in Lismore, Simp-Lee Yoga in Wagga Wagga, and the rest). The studios aren't linked externally; each card says "Enquire about this studio".
6. **FAQ** (pin method), then the closing band **APPLY**.

### Online Courses `/online-courses`

1. **Compact heading.** "Online Yoga Teacher Training Courses", with chips: ★ 4.9 Google · Yoga Alliance CE hours (YACEP) · Lifetime access.
2. **Our 3 most popular bundles** as "plans that step up", with heights proportional to their hours:
   - Breathwork + Meditation **$549** / 70h
   - Breathwork + Yin + Meditation **$739** / 120h (most popular)
   - The Complete Experience **$1,599** / 375h
3. **Course explorer** (signature interaction 1).
   - A list of all 11 courses, each with hours and price (90 days / lifetime). Hovering or focusing a row crossfades one shared circle preview photo.
   - Clicking a row opens a detail drawer: the promo video lightbox (8 real videos), a short summary, highlights, a 90-days / Lifetime price toggle, and an **Enrol** button that pre-fills the form.
4. **Build your bundle.** Tick courses, and the hours, price, price per hour and saving update live. It reproduces the site's **exact** pricing logic: the course list with hours and prices, and the price curve by total hours, read from the live page.
5. **Breathe to Lead.** A band for the free 3-day intro series, with its real copy, linking to the form.
6. **What every price includes**, the 7-day refund guarantee, then the FAQ (pin method) and the closing band **ENROL**.

### Retreats `/retreats`

1. **Compact heading** with an **India | Japan** switch.
2. **Awaken Your Heart, Rishikesh.** A circle window of `YC_1516`, plus the facts: 8 days, Mon 29 March – 6 April 2027, **USD 1,500 all-inclusive**. An inclusions accordion, and a mosaic from `YC_1155`, `YC_1165-1`, `20250425_110928` and the ashram, Ganga and cave photos.
3. **Sakura Zen, Kyoto.** Compact, because there are only three small photos (about 580px), shown at native size. Dates: 28 March – 2 April, plus 2 – 8 April (sold out). Price shown as "Contact for price" (no price on the source site). Includes the real note that it's a cultural and Zen immersion, not a yoga retreat.
4. **Retreater testimonials** as cards, then the closing band **JOIN**.

### About `/about`

1. **Compact heading** "लोक Loka Yoga", with the real meaning line.
2. **Story.** A split: "running in Bali and India since 2016", with photos in two motif shapes.
3. **Founders.** Alternating rows with HD circle portraits (`Taryn_LowRes-09` 2048×2560, `bioshot17-brighter` 3200×4800) and their real bios, condensed.
4. **Teachers.** A drag carousel of portrait cards: Stella, Sharada, Jeanne, Deva, Chiara (570×600 each, all the same shape).
5. **The shala.** A sticky photo that crossfades through 4 shala photos as the feature list scrolls past.
6. **Values & accreditation.** The LGBTQIA+ Safe Space statement, the Yoga Alliance / YACEP / E-RYT badges, and the press logos. Then the closing band.

### Journal `/journal` + 6 articles

- **Index:** one featured article, then an editorial list of 5 with a hover-swap preview.
- **Articles:**
  - What Are the 7 Chakras?
  - The 8 Limbs of Yoga
  - Pranayama vs Breathwork
  - Yin vs Vinyasa
  - 200-Hour YTT: What to Expect
  - Bali YTT Cost
- **Template:** a compact title header, one hero image, and the full real text. Citations are plain text, not outbound links. Each article ends with a link to a related course. That's 6 images in total, within the rule of 10 or fewer.

### Contact `/contact`

- No heading band. Uses the pin method.
- **Left panel (pinned):** "Contact Us", email, WhatsApp, Kedungu Bali, an embedded map and a circle photo.
- **Right: one form.** Name, email, phone, a **topic** (200hr / 100hr / Hybrid Bali / Hybrid Australia / an online course / India / Japan / Breathe to Lead / Other, pre-filled from whichever button sent the visitor), preferred date and message.
- **Sending:** it opens a WhatsApp or email message, and never fakes a "sent" confirmation.
- Fits one screen together with the footer.

### 404

A compact page with the spiral motif and links back to the main pages.

## 5. Interaction plan

| Element | What it does |
|---|---|
| **Global** | GSAP + ScrollTrigger reveals (text fades and rises a few pixels; photos unmask inside their shape). A failsafe makes everything visible after about 2s, and reduced-motion support is built in. Hover on every card and photo (lift about 4px, image scale 1.03). Visible focus rings in spiral teal. |
| **Signature 1** | Course explorer with a hover-swap circle preview and a detail drawer (Online). |
| **Signature 2** | "A day at Loka": a sticky photo crossfade synced to the real schedule (Bali YTT). The About shala section reuses the same component. |
| **Loud moment** | The hero circle's shutter reveal, used once on the whole site. |
| **Live things** | The home programme switcher, the bundle calculator, the Bali/Australia and India/Japan switches, and Apply buttons that pre-fill the form's topic. |
| **Components** | Tabs with ARIA, filled-tile accordions (one open at a time), drag carousels (native scroll-snap, no arrow symbols), a video lightbox (MP4 with poster, loaded only on click), and a photo lightbox. |

Not used: cursor followers, marquees, scrub text, scroll-progress lines, tilt effects, or an entrance animation on every element. Every animation goes through the `animate` checks (purpose, curve, duration) and the `animation-performance` checks (only `transform` and `opacity`).

## 6. Compact-content decisions

- **Testimonials:** the source has 30+ long ones per page. Show 6 per page, each as an excerpt of its first one or two sentences with "…", plus the name and country, word for word.
- **Prices:** the same price block repeated under each date becomes one price card set plus a date list.
- **Curricula:** module titles plus a one-line summary each, inside accordions.
- **FAQs:** the 6–8 most useful per page.
- **Removed:** the Instagram grid of 400px phone photos, repeated "Live your dream" filler, sale banners and coupon codes.
- **Nothing invented or lost:** all prices, dates, names and contact details are kept exactly as on the site.

## 7. Asset plan

- **Photos:** optimised WebP copies (1600px plus an 800px small size) go in `public/`. The originals stay in `docs/source-audit/original-assets/` and are gitignored, because they're 630 MB.
- **Hero:** four HD photos (1600–2500px).
- **Small images used small only:** Japan photos, instructor cards, press logos and badges.
- **Excluded as not the school's own photos:**
  - 6 "studying at home" images at 2752×1536 and `breathing.png`, which look AI-generated;
  - `pexels-ivan-samkov` (stock);
  - promo flyers and mockups with text baked in.
- **Videos:** the 9 promos are re-encoded to 720p for the web (about 8–15 MB each, the 200hr film included), load only when played, and each has a poster. The duplicate Yin copy is dropped.
- **Fonts:** Marcellus and Urbanist, self-hosted as woff2.
- **Logo:** the original 307×50 PNG, unchanged. It's white via CSS in the footer.

## 8. QA plan

- **Self-check:** the full `qa-checklist.md`.
- **Hero and last-screen fit:** measured by script on every page at 1920×1080, 1536×864, 1440×900, 1366×768, 1280×720 and 1024×768, plus phones.
- **Animations:** checked against `review-animations` and `animation-performance`.
- **Accessibility:** checked against `web-design-guidelines`.
- **Visual check:** the `design-taste-frontend` inspector plus screenshots at 3 widths.
- **Generic patterns:** the `redesign-existing-projects` audit.
- **Build:** `npm run build` clean, then a dev server on a free port (checked with netstat; not 3000 or 3100).

## 9. Owner questions (not blocking; defaults in brackets)

1. **Vector logo, and the wordmark's font name?** [Using the 307×50 PNG, with Marcellus as the matching font.]
2. **Japan retreat price and year?** [Showing "Contact for price", with the dates as listed.]
3. **Which year are the 100hr dates (May 18–30, Nov 9–21)?** [Shown without a year.]
4. **The early-bird and regular 200hr prices:** when does the early-bird rate end? [Showing both, as the site does.]
5. **Should the new site link to the student login (online school platform)?** [Left out, because the link would leave the site.]
6. **Newsletter:** can the ConvertKit form be embedded? [No newsletter for now.]
7. **The Google rating shows as 4.9 on one page and 5 on another (303 reviews).** [Using 4.9.]
8. **Confirm the "studying at home" images aren't to be used.** [Excluded.]

---

Reply **start Phase 2** to build this plan.
