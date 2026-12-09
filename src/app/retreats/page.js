import Link from "next/link";
import { india, japan, retreatTestimonials } from "@/data/retreats";
import PageHead from "@/components/PageHead";
import { SwitchRoot, SwitchTabs, SwitchPanel } from "@/components/Switch";
import Img from "@/components/Img";
import Accordion from "@/components/Accordion";
import DateRows from "@/components/DateRows";
import PhotoMosaic from "@/components/PhotoMosaic";
import Quotes from "@/components/Quotes";
import Tabs from "@/components/Tabs";
import ClosingBand from "@/components/ClosingBand";

export const metadata = {
  title: "Yoga Retreats: Rishikesh, India & Kyoto, Japan",
  description: "8-day Awaken Your Heart yoga retreat in Rishikesh, India, and the Sakura Zen retreat in Kyoto during cherry blossom season. Led by Taryn & Yann.",
};

const first = (t) => t.split(/(?<=[.!?])\s/)[0];
const cap = (s) => { const t = s === s.toUpperCase() ? s.charAt(0) + s.slice(1).toLowerCase() : s; return t.charAt(0).toUpperCase() + t.slice(1); };

export default function Retreats() {
  return (
    <div className="page">
      <SwitchRoot options={[{ key: "india", label: "India" }, { key: "japan", label: "Japan" }]} param="retreat">
        <PageHead title="Retreats" lead="We have something for everybody!">
          <SwitchTabs label="Choose a retreat" />
        </PageHead>

        <SwitchPanel when="india">
          <section className="wrap split" aria-labelledby="india-title">
            <div className="circle ringed" data-unmask>
              <Img src={india.images.hero} alt="Partner yoga by the Ganges in Rishikesh, India" sizes="(max-width: 900px) 92vw, 46vw" priority />
            </div>
            <div data-reveal>
              <h2 id="india-title">{india.name}</h2>
              <p className="person__role" style={{ marginTop: 8 }}>{india.place}</p>
              <p className="lead">{first(india.lead)}</p>
              <dl className="facts">
                <div><dt>Dates</dt><dd>{india.dates.label}</dd></div>
                <div><dt>Length</dt><dd>{india.days} days</dd></div>
                <div><dt>Price</dt><dd>{india.price}</dd></div>
              </dl>
              <div className="btn-row" style={{ marginTop: 24 }}>
                <Link href={`/contact?topic=india&date=${encodeURIComponent(india.dates.label)}`} prefetch={false} className="btn btn--primary">Join us in Rishikesh</Link>
              </div>
            </div>
          </section>

          <section className="field field--mist" aria-labelledby="india-inc">
            <div className="wrap">
              <div className="head" data-reveal>
                <h2 id="india-inc">What is Included</h2>
                <p>{india.price}. {india.dates.label}.</p>
              </div>
              <Tabs
                label="Retreat details"
                items={[
                  { label: "Included", content: <Accordion name="india-included" items={india.included.map((i) => ({ title: cap(i.title), text: i.text }))} /> },
                  { label: "Activities & tours", content: <Accordion name="india-activities" items={india.activities.map((i) => ({ title: cap(i.title), text: i.text }))} /> },
                  { label: "What you’ll gain", content: <ul className="spiral-list two-col">{india.gain.map((g) => <li key={g}>{g}</li>)}</ul> },
                  { label: "Photos", content: <PhotoMosaic label="Rishikesh retreat photos" columns={3} photos={india.images.gallery.map((src) => ({ src, alt: "Loka Yoga retreat in Rishikesh, India" }))} /> },
                ]}
              />
            </div>
          </section>
        </SwitchPanel>

        <SwitchPanel when="japan">
          <section className="wrap split split--wide-text" aria-labelledby="japan-title">
            <div data-reveal>
              <h2 id="japan-title">{japan.name}</h2>
              <p className="person__role" style={{ marginTop: 8 }}>{japan.place}</p>
              <p className="lead">{first(japan.lead)}</p>
              <p className="soft">{first(japan.note)}</p>
              <dl className="facts">
                <div><dt>Price</dt><dd>From USD $2,500</dd></div>
                <div><dt>Season</dt><dd>Cherry blossom season</dd></div>
              </dl>
            </div>
            <DateRows dates={japan.dates.map((d) => ({ ...d, href: `/contact?topic=japan&date=${encodeURIComponent(d.label)}` }))} cta="Join us in Japan" />
          </section>

          <section className="field field--mist" aria-labelledby="japan-nutshell">
            <div className="wrap split" style={{ alignItems: "start" }}>
              <div>
                <h2 id="japan-nutshell" style={{ marginBottom: 16 }}>Kyoto Retreat: In a Nutshell</h2>
                <Accordion name="japan" items={[
                  { title: "In a nutshell", list: japan.nutshell },
                  { title: "What is included", list: japan.included },
                  { title: "Accommodation", text: japan.accommodation },
                ]} />
              </div>
              <ul className="japan-strip" data-reveal-group>
                {japan.images.map((src) => <li key={src} className="zoom"><Img src={src} alt="Japan retreat in Kyoto" sizes="300px" /></li>)}
              </ul>
            </div>
          </section>
        </SwitchPanel>
      </SwitchRoot>

      <section className="wrap" aria-labelledby="retreaters">
        <div className="head" data-reveal>
          <h2 id="retreaters">Hear it Directly from Previous Retreaters</h2>
          <p>It’s time to reTREAT yourself!!</p>
        </div>
        <Quotes items={retreatTestimonials} label="Retreat testimonials" max={4} />
      </section>

      <ClosingBand
        title="Embark On This Life Changing Journey"
        text={`${india.name}, ${india.place}: ${india.dates.label}.`}
        image="images/YC_1155.jpg"
        alt="Meditating on the rocks by the river in Rishikesh"
        href="/contact?topic=india"
        cta="Join us"
      />
    </div>
  );
}
