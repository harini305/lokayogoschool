import Link from "next/link";
import { hybrid } from "@/data/ytt";
import PageHead from "@/components/PageHead";
import { SwitchRoot, SwitchTabs, SwitchPanel } from "@/components/Switch";
import Img from "@/components/Img";
import GrowTiles from "@/components/GrowTiles";
import PlansStepUp from "@/components/PlansStepUp";
import Accordion from "@/components/Accordion";
import DateRows from "@/components/DateRows";
import Quotes from "@/components/Quotes";
import VideoLightbox from "@/components/VideoLightbox";
import ClosingBand from "@/components/ClosingBand";
import Tabs from "@/components/Tabs";

export const metadata = {
  title: "Hybrid 200hr Yoga Teacher Training: Online + Bali or Australia",
  description: "180 hours online at your own pace, then 5 days in person in Bali or at a partner studio in Australia. Yoga Alliance RYT 200 certificate.",
};

const FILM = "videos/200-hour-yoga-teacher-training__stream-a29ed5f6.mp4";
const usd = (n) => "$" + n.toLocaleString("en-US");
const first = (t) => t.split(/(?<=[.!?])\s/)[0];

export default function Hybrid() {
  const { images } = hybrid;
  const stepImages = { bali: [images.step1, images.step2, images.step3], australia: [images.step1, images.step2, images.australia] };
  const stepAlts = ["Trainees beginning their training in the shala", "A recorded online lesson from the training", "Graduates celebrating together"];
  const planImages = [null, { src: "images/DSC_3439.jpg", alt: "Trainees in the Bali Yoga Shala during the immersion" }, { src: "images/Deluxe-Pool-View-Room-1.webp", alt: "A Deluxe Pool View Room near the shala" }];
  const plans = hybrid.plans.map((p, i) => ({
    name: p.name,
    price: usd(p.price),
    meta: p.summary.replace(/\s·\s/g, ", "),
    items: i === 0 ? p.items.slice(0, 5) : p.items,
    popular: p.popular,
    image: planImages[i]?.src,
    imageAlt: planImages[i]?.alt,
    cta: `Enrol for ${usd(p.price)}`,
    href: `/contact?topic=hybrid&package=${encodeURIComponent(p.name)}`,
  }));

  return (
    <div className="page">
      <SwitchRoot options={[{ key: "bali", label: "Bali" }, { key: "australia", label: "Australia" }]} param="location">
        <PageHead title={hybrid.title} lead={hybrid.tagline}>
          <SwitchTabs label="Where you finish your training" />
        </PageHead>

        {["bali", "australia"].map((loc) => (
          <SwitchPanel key={loc} when={loc}>
            <GrowTiles
              title="How it works…"
              lead={first(hybrid.lead)}
              steps={hybrid.steps[loc].map((s, i) => ({ ...s, text: first(s.text), image: stepImages[loc][i], alt: stepAlts[i] }))}
            />
          </SwitchPanel>
        ))}

        <section className="field field--mist" aria-labelledby="online-title">
          <div className="wrap pin-split">
            <div className="pin-split__panel">
              <h2 id="online-title">{hybrid.online.title}</h2>
              <p className="soft">{first(hybrid.online.text)}</p>
              <div className="pin-split__visual"><Img src={images.online} alt="Trainees practising in the Bali Yoga Shala" sizes="(max-width: 900px) 92vw, 36vw" /></div>
            </div>
            <div>
              <Accordion items={hybrid.online.items} name="online-modules" />
              <div className="pkg pkg--2" style={{ marginTop: 8 }} data-reveal>
                <h3 className="pkg__name">{hybrid.sameCertificate.title}</h3>
                <p>{first(hybrid.sameCertificate.text)}</p>
              </div>
            </div>
          </div>
        </section>

        <PlansStepUp id="prices" step={false} title="3 ways to join our International Hybrid 200hr YTT…" lead={first(hybrid.upgrade.text)} plans={plans} />

        <SwitchPanel when="bali">
          <section className="wrap" aria-labelledby="immersions">
            <div className="head" data-reveal>
              <h2 id="immersions">Dates & Prices</h2>
              <p>The online component starts the moment you enrol. Your immersion is whichever date suits you.</p>
            </div>
            <DateRows
              grid
              cta="Choose"
              dates={hybrid.baliDates.map((d) => ({ ...d, href: `/contact?topic=hybrid&date=${encodeURIComponent(d.label)}` }))}
              extra={(
                <>
                  <span className="dates__extra-title">{hybrid.upgrade.title}</span>
                  <Link href="/contact?topic=hybrid&package=Upgrade" prefetch={false} className="text-link">Upgrade my enrolment</Link>
                </>
              )}
            />
          </section>
        </SwitchPanel>
        <SwitchPanel when="australia">
          <section className="wrap" aria-labelledby="studios">
            <div className="head" data-reveal>
              <h2 id="studios">Find Your Local Studio</h2>
              <p>{first(hybrid.studiosIntro)}</p>
            </div>
            <Tabs
              label="State"
              items={[...new Set(hybrid.studios.map((s) => s.state))].map((state) => ({
                label: state,
                content: (
                  <ul className="studios">
                    {hybrid.studios.filter((s) => s.state === state).map((s) => (
                      <li key={s.name} className="studio lift">
                        <h3>{s.name}</h3>
                        <p className="small soft">{s.location}</p>
                        <Link href={`/contact?topic=hybrid-au&studio=${encodeURIComponent(s.name + ", " + s.location)}`} prefetch={false} className="text-link">Enquire about this studio</Link>
                      </li>
                    ))}
                  </ul>
                ),
              }))}
            />
          </section>
        </SwitchPanel>
      </SwitchRoot>

      <section className="wrap" aria-labelledby="hyb-voices">
        <div className="head" data-reveal>
          <h2 id="hyb-voices" className="h-quote">“This 200hr YTT experience completely transformed my life…”</h2>
          <div className="head__film"><VideoLightbox video={FILM} label="Loka Yoga School 200-hour YTT film" /></div>
        </div>
        <Quotes items={hybrid.testimonials} max={4} />
      </section>

      <section className="wrap" aria-labelledby="hyb-faq">
        <div className="pin-split">
          <div className="pin-split__panel">
            <h2 id="hyb-faq">Frequently Asked Questions</h2>
            <div className="pin-split__visual"><Img src={images.step3} alt="" sizes="(max-width: 900px) 92vw, 36vw" /></div>
            <Link href="/contact?topic=hybrid" prefetch={false} className="btn btn--primary">Contact us directly</Link>
          </div>
          <Accordion items={hybrid.faq.slice(0, 6)} name="hyb-faq" />
        </div>
      </section>

      <ClosingBand
        title="Enrol and start today."
        text="Enrol in the online component now and your place is guaranteed on the immersion of your choice."
        image={images.step3}
        alt="Graduates celebrating together"
        href="/contact?topic=hybrid"
        cta="Enrol now"
      />
    </div>
  );
}

