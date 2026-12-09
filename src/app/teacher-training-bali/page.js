import Link from "next/link";
import { bali200, bali100, instructors, accommodation } from "@/data/ytt";
import PageHead from "@/components/PageHead";
import { SwitchRoot, SwitchTabs, SwitchPanel } from "@/components/Switch";
import Img from "@/components/Img";
import StickySwap from "@/components/StickySwap";
import Accordion from "@/components/Accordion";
import DateRows from "@/components/DateRows";
import Quotes from "@/components/Quotes";
import VideoLightbox from "@/components/VideoLightbox";
import PhotoMosaic from "@/components/PhotoMosaic";
import ClosingBand from "@/components/ClosingBand";

export const metadata = {
  title: "Yoga Teacher Training in Bali: 200hr & 100hr",
  description: "Join the best yoga school in Bali for a 28-day 200-hour yoga teacher training. Yoga Alliance certified, max 16 students. 2027 dates. From USD $2,800.",
};

const FILM = "videos/200-hour-yoga-teacher-training__stream-a29ed5f6.mp4";
const usd = (n) => "USD $" + n.toLocaleString("en-US");

function scheduleItems() {
  const s = bali200.images.schedule;
  let techniquesSeen = 0;
  return bali200.schedule.map((row) => {
    const t = row.session.toLowerCase();
    let image = null, alt = "";
    if (t.includes("asana") || t.includes("complete yoga practice")) { image = s.practice; alt = "Trainees in a group practice in the Bali Yoga Shala"; }
    else if (t.includes("anatomy")) { image = s.anatomy; alt = "A teacher giving a hands-on alignment assist"; }
    else if (t.includes("philosophy")) { image = s.philosophy; alt = "Trainees seated together in a philosophy session"; }
    else if (t.includes("techniques")) {
      techniquesSeen += 1;
      image = techniquesSeen === 1 ? s.techniques : bali200.images.overview;
      alt = "Trainees practising teaching techniques in the shala";
    }
    return { head: row.time, text: row.session, image, alt };
  });
}

function Instructors() {
  return (
    <section className="wrap" aria-labelledby="instructors-title">
      <div className="head" data-reveal>
        <h2 id="instructors-title">Meet our Instructors</h2>
        <p>Our team comprises practitioners committed to our fields of expertise. By dedicating our lives to our self-practice and development, we have gained the ability to aid others in taking the next step on their journey.</p>
      </div>
      <ul className="people" data-reveal-group>
        {instructors.map((p) => (
          <li key={p.name} className="person">
            <div className="person__photo"><div className="circle"><Img src={p.image} alt={p.name} sizes="(max-width: 900px) 56vw, 22vw" /></div></div>
            <h3>{p.name}</h3>
            <p className="person__role">{p.role}</p>
            <p className="soft">{p.bio}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Accommodation() {
  return (
    <section className="field field--mist" aria-labelledby="stay-title">
      <div className="wrap">
        <div className="head" data-reveal>
          <h2 id="stay-title">{accommodation.title}</h2>
          <p>{accommodation.text}</p>
        </div>
        <PhotoMosaic
          label="Accommodation photos"
          photos={accommodation.rooms.map((r) => ({ src: r.image, alt: r.name, caption: r.name }))}
        />
        <div className="stay-features">
          <div data-reveal>
            <h3 style={{ marginBottom: 10 }}>{accommodation.shala.title}</h3>
            <p className="soft">{accommodation.shala.text}</p>
          </div>
          <ul className="spiral-list two-col" data-reveal-group>
            {accommodation.features.map((f) => (
              <li key={f.title}><strong>{f.title}</strong> {f.text}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Faq({ items, name, image }) {
  return (
    <section className="wrap" aria-labelledby={`${name}-faq`}>
      <div className="pin-split">
        <div className="pin-split__panel">
          <h2 id={`${name}-faq`}>Frequently Asked Questions</h2>
          <p className="soft">Please do not hesitate to contact us with any questions you have…no question is too big or too small!</p>
          <div className="pin-split__visual"><Img src={image} alt="" sizes="(max-width: 900px) 92vw, 36vw" /></div>
          <Link href="/contact" prefetch={false} className="btn btn--primary">Contact us directly</Link>
        </div>
        <Accordion items={items} name={`${name}-faq`} />
      </div>
    </section>
  );
}

export default function BaliYTT() {
  const day = scheduleItems();
  return (
    <div className="page">
      <SwitchRoot options={[{ key: "200", label: "200hr" }, { key: "100", label: "100hr Advanced" }]} param="programme">
        <PageHead title="Yoga Teacher Training in Bali">
          <SwitchTabs label="Choose a programme" />
        </PageHead>

        {/* ---------------- 200hr ---------------- */}
        <SwitchPanel when="200">
          <section className="wrap split" aria-labelledby="t200">
            <div className="square ringed" data-unmask>
              <Img src={bali200.images.overview} alt="A Loka Yoga School class with arms raised in the shala" sizes="(max-width: 900px) 92vw, 46vw" />
            </div>
            <div data-reveal>
              <h2 id="t200">{bali200.title}</h2>
              <p className="lead">{bali200.lead}</p>
              <dl className="facts">
                {bali200.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
              </dl>
              <div className="btn-row" style={{ marginTop: 24 }}>
                <Link href="/contact?topic=200hr" prefetch={false} className="btn btn--primary">Apply for the 200hr</Link>
                <a href="#dates-200" className="btn btn--outline">2027 dates & prices</a>
              </div>
            </div>
          </section>

          <section className="wrap" aria-labelledby="day-title">
            <div className="head" data-reveal>
              <h2 id="day-title">Our Daily Schedule</h2>
              <p>{bali200.scheduleNote}</p>
            </div>
            <StickySwap
              items={day}
              label="A day at Loka Yoga School"
            />
          </section>

          <section className="wrap" aria-labelledby="curr-title">
            <div className="pin-split">
              <div className="pin-split__panel">
                <h2 id="curr-title">Curriculum</h2>
                <p className="soft">{bali200.curriculumIntro}</p>
                <div className="pin-split__visual"><Img src={bali200.images.curriculum} alt="Hands arranging a flower mandala during the training" sizes="(max-width: 900px) 92vw, 36vw" /></div>
                <Link href="/contact?topic=200hr" prefetch={false} className="btn btn--primary">Apply now</Link>
              </div>
              <div>
                <Accordion items={bali200.curriculum} name="curriculum" />
                <div className="pkg pkg--1" style={{ marginTop: 8 }} data-reveal>
                  <h3 className="pkg__name">The Yoga Teacher Training (YTT) package includes:</h3>
                  <ul className="spiral-list">{bali200.includes.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
                <div className="split" style={{ marginTop: 22, alignItems: "start", gap: 22 }} data-reveal>
                  <div><h3 style={{ marginBottom: 8 }}>Prerequisites</h3><p className="soft">{bali200.prerequisites}</p></div>
                  <div><h3 style={{ marginBottom: 8 }}>Certification</h3><p className="soft">{bali200.certification}</p></div>
                </div>
              </div>
            </div>
          </section>

          <section className="field field--mist" id="dates-200" aria-labelledby="dp200">
            <div className="wrap">
              <div className="head" data-reveal>
                <h2 id="dp200">Dates & Prices</h2>
                <p><strong>{bali200.earlyBird}</strong> {bali200.datesNote}</p>
              </div>
              <div className="dp-grid">
                <div className="pkg-row" data-reveal-group>
                  {bali200.packages.map((p, i) => (
                    <div key={p.name} className={`pkg pkg--${i + 1}`}>
                      <h3 className="pkg__name">{p.name}</h3>
                      <p className="pkg__price">{usd(p.price)}</p>
                      <p className="pkg__regular">Early bird rate. Regular price {usd(p.regular)}.</p>
                      <ul className="spiral-list">{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
                    </div>
                  ))}
                </div>
                <DateRows
                  dates={bali200.dates.map((d) => ({ ...d, href: `/contact?topic=200hr&date=${encodeURIComponent(d.label + " 2027")}` }))}
                  note="Placements are strictly limited to only 16 students per training."
                />
              </div>
            </div>
          </section>
        </SwitchPanel>

        {/* ---------------- 100hr ---------------- */}
        <SwitchPanel when="100">
          <section className="wrap split" aria-labelledby="t100">
            <div className="square ringed" data-unmask>
              <Img src={bali100.images.overview} alt="Advanced trainees practising in the shala" sizes="(max-width: 900px) 92vw, 46vw" />
            </div>
            <div data-reveal>
              <h2 id="t100">{bali100.title}</h2>
              <p className="lead">{bali100.lead}</p>
              <dl className="facts">
                {bali100.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
              </dl>
              <div className="btn-row" style={{ marginTop: 24 }}>
                <Link href="/contact?topic=100hr" prefetch={false} className="btn btn--primary">Apply for the 100hr</Link>
                <a href="#dates-100" className="btn btn--outline">Dates & price</a>
              </div>
            </div>
          </section>

          <section className="wrap" aria-labelledby="gain-title">
            <div className="split split--wide-text" style={{ alignItems: "stretch" }}>
              <div data-reveal>
                <h2 id="gain-title">What will you gain from this immersion?</h2>
                <ul className="spiral-list" style={{ marginTop: 18 }}>{bali100.gain.map((g) => <li key={g}>{g}</li>)}</ul>
              </div>
              <div className="pin-split__visual" style={{ minHeight: 320 }} data-unmask>
                <Img src={bali100.images.secondary} alt="Trainees together during the 100-hour immersion" sizes="(max-width: 900px) 92vw, 40vw" />
              </div>
            </div>
          </section>

          <section className="field field--mist" id="dates-100" aria-labelledby="dp100">
            <div className="wrap split" style={{ alignItems: "start" }}>
              <div data-reveal>
                <h2 id="dp100" style={{ marginBottom: 14 }}>Dates & Prices</h2>
                <div className="pkg pkg--2">
                  <h3 className="pkg__name">{bali100.priceLabel}</h3>
                  <p className="pkg__price">{usd(bali100.price)}</p>
                  <p className="pkg__regular">{bali100.discountNote}</p>
                </div>
                <div className="split" style={{ marginTop: 22, gap: 22, alignItems: "start" }}>
                  <div><h3 style={{ marginBottom: 8 }}>Prerequisites</h3><p className="soft">{bali100.prerequisites}</p></div>
                  <div><h3 style={{ marginBottom: 8 }}>{bali100.accreditation.title}</h3><p className="soft">{bali100.accreditation.text}</p></div>
                </div>
              </div>
              <div>
                <DateRows dates={bali100.dates.map((d) => ({ ...d, href: `/contact?topic=100hr&date=${encodeURIComponent(d.label)}` }))} note="Placements are strictly limited to only 16 students per training." />
                <div className="pkg pkg--1" style={{ marginTop: 8 }} data-reveal>
                  <h3 className="pkg__name">The 100-hour certified yoga retreat includes:</h3>
                  <ul className="spiral-list">{bali100.includes.slice(0, 9).map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              </div>
            </div>
          </section>
        </SwitchPanel>

        <Instructors />
        <Accommodation />

        <SwitchPanel when="200">
          <section className="wrap" aria-labelledby="grad200">
            <div className="voices__grid">
              <div className="voices__feature" data-reveal>
                <h2 id="grad200" style={{ marginBottom: 18 }}>Hear it Directly from our Graduates</h2>
                <p className="soft">With over 30 years teaching, we truly believe you will love your experience with us.</p>
              </div>
              <div className="voices__film" data-reveal>
                <VideoLightbox video={FILM} label="Loka Yoga School 200-hour YTT film" />
              </div>
            </div>
            <Quotes items={bali200.testimonials} />
          </section>
          <Faq items={bali200.faq} name="f200" image={bali200.images.schedule.philosophy} />
        </SwitchPanel>
        <SwitchPanel when="100">
          <section className="wrap" aria-labelledby="grad100">
            <div className="head" data-reveal>
              <h2 id="grad100">Graduate Testimonials</h2>
              <p>I gained even more skills to add to my yogi toolkit and offer my own students back home!</p>
            </div>
            <Quotes items={bali100.testimonials} />
          </section>
          <Faq items={bali100.faq} name="f100" image={bali100.images.secondary} />
        </SwitchPanel>
      </SwitchRoot>

      <ClosingBand word="APPLY" sentence="Live your dream: the next 200hr YTT in Bali starts July 3, 2027." href="/contact?topic=200hr" />
    </div>
  );
}
