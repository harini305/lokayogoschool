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
import Tabs from "@/components/Tabs";
import RevealCard from "@/components/RevealCard";
import ClosingBand from "@/components/ClosingBand";

export const metadata = {
  title: "Yoga Teacher Training in Bali: 200hr & 100hr",
  description: "Join the best yoga school in Bali for a 28-day 200-hour yoga teacher training. Yoga Alliance certified, max 16 students. 2027 dates. From USD $2,800.",
};

const FILM = "videos/200-hour-yoga-teacher-training__stream-a29ed5f6.mp4";
const usd = (n) => "USD $" + n.toLocaleString("en-US");
const first = (t) => t.split(/(?<=[.!?])\s/)[0];
const List = ({ items }) => <ul className="spiral-list">{items.map((i) => <li key={i}>{i}</li>)}</ul>;

function scheduleItems() {
  const s = bali200.images.schedule;
  let techniquesSeen = 0;
  return bali200.schedule.map((row) => {
    const t = row.session.toLowerCase();
    let image = null, alt = "";
    if (t.includes("asana") || t.includes("complete yoga practice")) { image = s.practice; alt = "Trainees in a group practice in the Bali Yoga Shala"; }
    else if (t.includes("anatomy")) { image = s.anatomy; alt = "A teacher giving a hands-on alignment assist"; }
    else if (t.includes("philosophy")) { image = s.philosophy; alt = "Trainees seated together in a philosophy session"; }
    else if (t.includes("techniques")) { techniquesSeen += 1; image = techniquesSeen === 1 ? s.techniques : bali200.images.overview; alt = "Trainees practising teaching techniques"; }
    return { head: row.time, text: row.session, image, alt };
  });
}

function Overview({ id, data, image, alt, topic, datesId }) {
  return (
    <section className="wrap split" aria-labelledby={id}>
      <div className="square ringed" data-unmask><Img src={image} alt={alt} sizes="(max-width: 900px) 92vw, 46vw" /></div>
      <div data-reveal>
        <h2 id={id}>{data.title}</h2>
        <p className="lead">{first(data.lead)}</p>
        <dl className="facts">{data.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>
        <div className="btn-row" style={{ marginTop: 24 }}>
          <Link href={`/contact?topic=${topic}`} prefetch={false} className="btn btn--primary">Apply now</Link>
          <a href={`#${datesId}`} className="btn btn--outline">Dates & prices</a>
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
          <div className="pin-split__visual"><Img src={image} alt="" sizes="(max-width: 900px) 92vw, 36vw" /></div>
          <Link href="/contact" prefetch={false} className="btn btn--primary">Contact us directly</Link>
        </div>
        <Accordion items={items.slice(0, 6)} name={`${name}-faq`} />
      </div>
    </section>
  );
}

export default function BaliYTT() {
  const roomTypes = [...new Set(accommodation.rooms.map((r) => r.name))];
  return (
    <div className="page">
      <SwitchRoot options={[{ key: "200", label: "200hr" }, { key: "100", label: "100hr Advanced" }]} param="programme">
        <PageHead title="Yoga Teacher Training in Bali">
          <SwitchTabs label="Choose a programme" />
        </PageHead>

        <SwitchPanel when="200">
          <Overview id="t200" data={bali200} image={bali200.images.overview} alt="A Loka Yoga School class with arms raised in the shala" topic="200hr" datesId="dates-200" />

          <section className="wrap" aria-labelledby="day-title">
            <div className="head" data-reveal>
              <h2 id="day-title">Our Daily Schedule</h2>
              <p>{bali200.scheduleNote}</p>
            </div>
            <StickySwap items={scheduleItems()} label="A day at Loka Yoga School" />
          </section>

          <section className="wrap" aria-labelledby="curr-title">
            <div className="pin-split">
              <div className="pin-split__panel">
                <h2 id="curr-title">Curriculum</h2>
                <p className="soft">{first(bali200.curriculumIntro)}</p>
                <div className="pin-split__visual"><Img src={bali200.images.curriculum} alt="Hands arranging a flower mandala during the training" sizes="(max-width: 900px) 92vw, 36vw" /></div>
                <Link href="/contact?topic=200hr" prefetch={false} className="btn btn--primary">Apply now</Link>
              </div>
              <Accordion
                name="curriculum"
                items={[
                  ...bali200.curriculum,
                  { title: "The YTT package includes", list: bali200.includes },
                  { title: "Prerequisites", text: bali200.prerequisites },
                  { title: "Certification", text: bali200.certification },
                ]}
              />
            </div>
          </section>

          <section className="field field--mist" id="dates-200" aria-labelledby="dp200">
            <div className="wrap">
              <div className="head" data-reveal>
                <h2 id="dp200">Dates & Prices</h2>
                <p><strong>{bali200.earlyBird}</strong> Placements are strictly limited to only 16 students per training.</p>
              </div>
              <div className="dp-grid">
                <div className="pkg-row" data-reveal-group>
                  {bali200.packages.map((p, i) => (
                    <div key={p.name} className={`pkg pkg--${i + 1}`}>
                      <h3 className="pkg__name">{p.name}</h3>
                      <p className="pkg__price">{usd(p.price)}</p>
                      <p className="pkg__regular">Early bird rate. Regular price {usd(p.regular)}.</p>
                      <List items={p.items.map((it) => first(it))} />
                    </div>
                  ))}
                </div>
                <DateRows dates={bali200.dates.map((d) => ({ ...d, href: `/contact?topic=200hr&date=${encodeURIComponent(d.label + " 2027")}` }))} />
              </div>
            </div>
          </section>
        </SwitchPanel>

        <SwitchPanel when="100">
          <Overview id="t100" data={bali100} image={bali100.images.overview} alt="Advanced trainees practising in the shala" topic="100hr" datesId="dates-100" />

          <section className="wrap" aria-labelledby="t100-more">
            <div className="pin-split">
              <div className="pin-split__panel">
                <h2 id="t100-more">What to expect</h2>
                <div className="pin-split__visual"><Img src={bali100.images.secondary} alt="Trainees together during the 100-hour immersion" sizes="(max-width: 900px) 92vw, 36vw" /></div>
                <Link href="/contact?topic=100hr" prefetch={false} className="btn btn--primary">Apply now</Link>
              </div>
              <Accordion
                name="t100-more"
                items={[
                  { title: "What will you gain from this immersion?", list: bali100.gain },
                  { title: "The 100-hour certified yoga retreat includes", list: bali100.includes.slice(0, 10) },
                  { title: "Prerequisites", text: bali100.prerequisites },
                  { title: bali100.accreditation.title, text: bali100.accreditation.text },
                ]}
              />
            </div>
          </section>

          <section className="field field--mist" id="dates-100" aria-labelledby="dp100">
            <div className="wrap dp-grid">
              <div className="pkg pkg--2" data-reveal>
                <h2 id="dp100" className="pkg__name">Dates & Prices: {bali100.priceLabel}</h2>
                <p className="pkg__price">{usd(bali100.price)}</p>
                <p className="pkg__regular">{bali100.discountNote}</p>
              </div>
              <DateRows dates={bali100.dates.map((d) => ({ ...d, href: `/contact?topic=100hr&date=${encodeURIComponent(d.label)}` }))} note="Placements are strictly limited to only 16 students per training." />
            </div>
          </section>
        </SwitchPanel>

        <section className="wrap" aria-labelledby="instructors-title">
          <div className="head" data-reveal>
            <h2 id="instructors-title">Meet our Instructors</h2>
            <p>Our team comprises practitioners committed to our fields of expertise.</p>
          </div>
          <div className="reveal-grid" data-reveal-group>
            {instructors.map((p) => <RevealCard key={p.name} {...p} />)}
          </div>
        </section>

        <section className="field field--mist" aria-labelledby="stay-title">
          <div className="wrap">
            <div className="head" data-reveal>
              <h2 id="stay-title">{accommodation.title}</h2>
              <p>{first(accommodation.text)}</p>
            </div>
            <Tabs
              label="Room types"
              items={roomTypes.map((t) => ({
                label: t.replace("Deluxe ", ""),
                content: <PhotoMosaic label={t} columns={3} photos={accommodation.rooms.filter((r) => r.name === t).concat(accommodation.rooms.filter((r) => r.name !== t)).slice(0, 3).map((r) => ({ src: r.image, alt: r.name, caption: r.name }))} />,
              }))}
            />
          </div>
        </section>

        <SwitchPanel when="200">
          <section className="wrap" aria-labelledby="grad200">
            <div className="head" data-reveal>
              <h2 id="grad200">Hear it Directly from our Graduates</h2>
              <div className="head__film"><VideoLightbox video={FILM} label="Loka Yoga School 200-hour YTT film" /></div>
            </div>
            <Quotes items={bali200.testimonials} max={4} />
          </section>
          <Faq items={bali200.faq} name="f200" image={bali200.images.schedule.philosophy} />
        </SwitchPanel>
        <SwitchPanel when="100">
          <section className="wrap" aria-labelledby="grad100">
            <div className="head" data-reveal><h2 id="grad100">Graduate Testimonials</h2></div>
            <Quotes items={bali100.testimonials} max={4} />
          </section>
          <Faq items={bali100.faq} name="f100" image={bali100.images.secondary} />
        </SwitchPanel>
      </SwitchRoot>

      <ClosingBand
        title="Live your dream"
        text="The next 200hr YTT in Bali starts July 3, 2027."
        image="images/DSC_8860.jpg"
        alt="Graduates around a flower mandala holding their certificates"
        href="/contact?topic=200hr"
      />
    </div>
  );
}
