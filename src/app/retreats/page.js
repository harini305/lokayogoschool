import Link from "next/link";
import { india, japan, retreatTestimonials } from "@/data/retreats";
import PageHead from "@/components/PageHead";
import { SwitchRoot, SwitchTabs, SwitchPanel } from "@/components/Switch";
import Img from "@/components/Img";
import Accordion from "@/components/Accordion";
import DateRows from "@/components/DateRows";
import PhotoMosaic from "@/components/PhotoMosaic";
import Quotes from "@/components/Quotes";
import ClosingBand from "@/components/ClosingBand";

export const metadata = {
  title: "Yoga Retreats: Rishikesh, India & Kyoto, Japan",
  description: "8-day Awaken Your Heart yoga retreat in Rishikesh, India, and the Sakura Zen retreat in Kyoto during cherry blossom season. Led by Taryn & Yann.",
};

const sentenceCase = (s) => { const t = s === s.toUpperCase() ? s.charAt(0) + s.slice(1).toLowerCase() : s; return t.charAt(0).toUpperCase() + t.slice(1); };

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
              <p className="lead">{india.lead}</p>
              <dl className="facts">
                <div><dt>Dates</dt><dd>{india.dates.label}</dd></div>
                <div><dt>Length</dt><dd>{india.days} days</dd></div>
                <div><dt>Price</dt><dd>{india.price}</dd></div>
              </dl>
              <div className="btn-row" style={{ marginTop: 24 }}>
                <Link href={`/contact?topic=india&date=${encodeURIComponent(india.dates.label)}`} prefetch={false} className="btn btn--primary">Join us in Rishikesh</Link>
                <a href="#india-included" className="btn btn--outline">What is included</a>
              </div>
            </div>
          </section>

          <section className="wrap" aria-labelledby="india-memories">
            <div className="head" data-reveal>
              <h2 id="india-memories">Memories of our Previous Rishikesh Retreats</h2>
              <p>{india.note.split(/(?<=\.)\s/).slice(0, 2).join(" ")}</p>
            </div>
            <PhotoMosaic label="Rishikesh retreat photos" columns={3} photos={india.images.gallery.map((src) => ({ src, alt: "Loka Yoga retreat in Rishikesh, India" }))} />
          </section>

          <section className="field field--mist" id="india-included" aria-labelledby="india-inc">
            <div className="wrap pin-split">
              <div className="pin-split__panel">
                <h2 id="india-inc">What is Included</h2>
                <p className="soft">{india.price}. {india.dates.label}.</p>
                <div className="pin-split__visual"><Img src="images/YC_1155.jpg" alt="Meditating on the rocks by the river in Rishikesh" sizes="(max-width: 900px) 92vw, 36vw" /></div>
                <Link href="/contact?topic=india" prefetch={false} className="btn btn--primary">Join us in Rishikesh</Link>
              </div>
              <div>
                <Accordion items={india.included.map((i) => ({ title: sentenceCase(i.title), text: i.text }))} name="india-included" />
                <h3 style={{ margin: "28px 0 12px" }}>Included Activities & Tours</h3>
                <Accordion items={india.activities.map((i) => ({ title: sentenceCase(i.title), text: i.text }))} name="india-activities" />
              </div>
            </div>
          </section>

          <section className="wrap split split--wide-text" aria-labelledby="india-gain">
            <div data-reveal>
              <h2 id="india-gain" style={{ marginBottom: 16 }}>What you’ll gain from the retreat</h2>
              <ul className="spiral-list two-col">{india.gain.map((g) => <li key={g}>{g}</li>)}</ul>
            </div>
            <div className="pin-split__visual" style={{ minHeight: 360 }} data-unmask>
              <Img src="images/20250425_110928.jpg" alt="Taryn and Yann under a banyan tree in India" sizes="(max-width: 900px) 92vw, 40vw" />
            </div>
          </section>
        </SwitchPanel>

        <SwitchPanel when="japan">
          <section className="wrap split split--wide-text" aria-labelledby="japan-title">
            <div data-reveal>
              <h2 id="japan-title">{japan.name}</h2>
              <p className="person__role" style={{ marginTop: 8 }}>{japan.place}</p>
              <p className="lead">{japan.lead}</p>
              <p className="soft">{japan.note}</p>
              <dl className="facts">
                <div><dt>Price</dt><dd>From USD $2,500</dd></div>
                <div><dt>Season</dt><dd>Cherry blossom season</dd></div>
              </dl>
            </div>
            <DateRows
              dates={japan.dates.map((d) => ({ ...d, href: `/contact?topic=japan&date=${encodeURIComponent(d.label)}` }))}
              cta="Join us in Japan"
            />
          </section>

          <section className="field field--mist" aria-labelledby="japan-nutshell">
            <div className="wrap">
              <div className="split" style={{ alignItems: "start" }}>
                <div data-reveal>
                  <h2 id="japan-nutshell" style={{ marginBottom: 16 }}>Kyoto Retreat: In a Nutshell</h2>
                  <ul className="spiral-list">{japan.nutshell.map((n) => <li key={n}>{n}</li>)}</ul>
                  <h3 style={{ margin: "26px 0 10px" }}>Accommodation</h3>
                  <p className="soft">{japan.accommodation}</p>
                </div>
                <div data-reveal>
                  <h3 style={{ marginBottom: 12 }}>What is Included</h3>
                  <ul className="spiral-list">{japan.included.map((n) => <li key={n}>{n}</li>)}</ul>
                </div>
              </div>
              <ul className="japan-strip" data-reveal-group>
                {japan.images.map((src) => (
                  <li key={src} className="zoom"><Img src={src} alt="Japan retreat in Kyoto" sizes="300px" /></li>
                ))}
              </ul>
            </div>
          </section>
        </SwitchPanel>
      </SwitchRoot>

      <section className="wrap" aria-labelledby="retreaters">
        <div className="head" data-reveal>
          <h2 id="retreaters">Hear it Directly from Previous Retreaters</h2>
          <p>Join us in amazing locations around the world to travel in a safe, supportive group and practice, breathe, connect, explore and invest in yourself. It’s time to reTREAT yourself!!</p>
        </div>
        <Quotes items={retreatTestimonials} label="Retreat testimonials" />
      </section>

      <ClosingBand word="JOIN" sentence="Embark On This Life Changing Journey" href="/contact?topic=india" />
    </div>
  );
}
