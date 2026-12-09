import Link from "next/link";
import { onlineIntro, bundles, courses, englishCourse, priceIncludes, refund, onlineFaq, breatheToLead, onlineTestimonials } from "@/data/online";
import PageHead from "@/components/PageHead";
import PlansStepUp from "@/components/PlansStepUp";
import CourseExplorer from "@/components/CourseExplorer";
import BundleCalculator from "@/components/BundleCalculator";
import Accordion from "@/components/Accordion";
import Quotes from "@/components/Quotes";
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

      <PlansStepUp id="bundles" title="Our 3 most popular Bundles" lead={onlineIntro.lead} plans={plans} />

      <section className="wrap" aria-labelledby="singles">
        <div className="head" data-reveal>
          <h2 id="singles">Single courses</h2>
          <p>Two ways to take any course on its own: 90 days of access with $4.99 a month after, cancellable anytime, or pay once and keep it for life.</p>
        </div>
        <CourseExplorer courses={courses} />
        <div className="pkg pkg--1 english" data-reveal style={{ marginTop: 14 }}>
          <div>
            <h3 className="pkg__name">{englishCourse.name}</h3>
            <p className="soft" style={{ marginTop: 6 }}>{englishCourse.summary}</p>
          </div>
          <div className="english__buy">
            <p className="pkg__price">{usd(englishCourse.price)}</p>
            <Link href={`/contact?topic=online&course=${encodeURIComponent(englishCourse.name)}`} prefetch={false} className="btn btn--outline">Enrol</Link>
          </div>
        </div>
      </section>

      <section className="field field--mist" aria-labelledby="bundle-title">
        <div className="wrap">
          <div className="head" data-reveal>
            <h2 id="bundle-title">Build Your Bundle</h2>
            <p>Tick the courses you want. The price, the CE hours and what each hour costs update as you choose, and any combination has a price: the more hours you take, the less each hour costs.</p>
          </div>
          <BundleCalculator />
        </div>
      </section>

      <section className="wrap split" aria-labelledby="btl">
        <div className="circle ringed btl__photo" data-unmask>
          <Img src={breatheToLead.image} alt="Taryn and Yann, founders of Loka Yoga School" sizes="(max-width: 900px) 80vw, 40vw" />
        </div>
        <div data-reveal>
          <h2 id="btl">{breatheToLead.title}</h2>
          <p className="lead" style={{ marginTop: 10 }}>{breatheToLead.subtitle}</p>
          <ul className="spiral-list" style={{ marginTop: 18 }}>{breatheToLead.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <Link href="/contact?topic=breathe" prefetch={false} className="btn btn--primary" style={{ marginTop: 22 }}>Get the free 3-day series</Link>
        </div>
      </section>

      <section className="field field--lagoon" aria-labelledby="includes">
        <div className="wrap">
          <div className="head" data-reveal>
            <h2 id="includes">What Every Price Includes:</h2>
            <p><strong>{refund.title}.</strong> {refund.text}</p>
          </div>
          <ul className="includes" data-reveal-group>
            {priceIncludes.map((p) => (
              <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap" aria-labelledby="online-voices">
        <div className="head" data-reveal>
          <h2 id="online-voices">Hear it Directly from our Graduates</h2>
          <p>Internationally certified courses, led by experts, taking you on a journey of transformation and setting you up for success, no matter where in the world you are!</p>
        </div>
        <Quotes items={onlineTestimonials} />
      </section>

      <section className="wrap" aria-labelledby="online-faq">
        <div className="pin-split">
          <div className="pin-split__panel">
            <h2 id="online-faq">Common questions</h2>
            <p className="soft">Please do not hesitate to contact us with any questions you have…no question is too big or too small!</p>
            <div className="pin-split__visual"><Img src={courses[0].image} alt="" sizes="(max-width: 900px) 92vw, 36vw" /></div>
            <Link href="/contact?topic=online" prefetch={false} className="btn btn--primary">Contact us directly</Link>
          </div>
          <Accordion items={onlineFaq} name="online-faq" />
        </div>
      </section>

      <ClosingBand word="ENROL" sentence="Start the day you enrol. Nothing to wait for and no timetable to keep." href="/contact?topic=online" />
    </div>
  );
}
