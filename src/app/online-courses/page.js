import Link from "next/link";
import { onlineIntro, bundles, courses, englishCourse, priceIncludes, refund, onlineFaq, breatheToLead } from "@/data/online";
import PageHead from "@/components/PageHead";
import PlansStepUp from "@/components/PlansStepUp";
import CourseExplorer from "@/components/CourseExplorer";
import BundleCalculator from "@/components/BundleCalculator";
import Accordion from "@/components/Accordion";
import Img from "@/components/Img";
import ClosingBand from "@/components/ClosingBand";

export const metadata = {
  title: "Online Yoga Teacher Training Courses & Prices",
  description: "Compare every Loka online yoga teacher training in one place: yin, breathwork, meditation, philosophy and more, with hours, prices and lifetime access.",
};

const usd = (n) => "$" + n.toLocaleString("en-US");

export default function Online() {
  const plans = bundles.map((b) => ({
    name: b.name,
    price: usd(b.price),
    meta: `${b.hours} CE hours, $${b.perHour.toFixed(2)} per hour`,
    items: b.items,
    note: `Worth ${b.worth} separately. Save ${b.save}`,
    popular: b.popular,
    cta: `Buy now for ${usd(b.price)}`,
    href: `/contact?topic=online&bundle=${encodeURIComponent(b.name)}&price=${b.price}`,
  }));

  return (
    <div className="page">
      <PageHead title={onlineIntro.title}>
        <ul className="chips" aria-label="At a glance">
          <li className="chip">4.9 from 303 Google reviews</li>
          <li className="chip">Yoga Alliance CE hours (YACEP)</li>
          <li className="chip">Lifetime access on every package</li>
        </ul>
      </PageHead>

      <PlansStepUp id="bundles" title="Our 3 most popular Bundles" lead="All teacher trainings count as Yoga Alliance continuing education hours (YACEP)." plans={plans} />

      <section className="wrap" aria-labelledby="singles">
        <div className="head" data-reveal>
          <h2 id="singles">Single courses</h2>
          <p>Tap a course for its video, highlights and prices. {englishCourse.name}: {usd(englishCourse.price)}, lifetime access.</p>
        </div>
        <CourseExplorer courses={courses} />
      </section>

      <section className="field field--mist" aria-labelledby="bundle-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <h2 id="bundle-title">Build Your Bundle</h2>
            <p>Tick the courses you want. The more hours you take, the less each hour costs.</p>
          </div>
          <BundleCalculator />
        </div>
      </section>

      <section className="field field--lagoon" aria-labelledby="btl">
        <div className="wrap split" style={{ alignItems: "center" }}>
          <div data-reveal>
            <h2 id="btl">{breatheToLead.title}</h2>
            <p className="lead" style={{ marginTop: 10 }}>{breatheToLead.subtitle}</p>
            <Link href="/contact?topic=breathe" prefetch={false} className="btn btn--light" style={{ marginTop: 18 }}>Get the free 3-day series</Link>
          </div>
          <ul className="includes includes--2" data-reveal-group>
            {priceIncludes.map((p) => <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="wrap" aria-labelledby="online-faq">
        <div className="pin-split">
          <div className="pin-split__panel">
            <h2 id="online-faq">Common questions</h2>
            <p className="soft"><strong>{refund.title}.</strong></p>
            <div className="pin-split__visual"><Img src={breatheToLead.image} alt="Taryn and Yann, founders of Loka Yoga School" sizes="(max-width: 900px) 92vw, 36vw" /></div>
            <Link href="/contact?topic=online" prefetch={false} className="btn btn--primary">Contact us directly</Link>
          </div>
          <Accordion items={onlineFaq} name="online-faq" />
        </div>
      </section>

      <ClosingBand
        title="Start the day you enrol"
        text="Nothing to wait for and no timetable to keep."
        image={courses[1].image}
        alt="Taryn and Yann teaching breathwork"
        href="/contact?topic=online"
        cta="Enrol now"
      />
    </div>
  );
}
