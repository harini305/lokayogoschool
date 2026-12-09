import Link from "next/link";
import { heroLead, lokaMeaning, programmes, founders, shala, testimonials, featuredQuote, press } from "@/data/home";
import { articles } from "@/data/journal";
import { site } from "@/data/site";
import { aboutIntro } from "@/data/about";
import Hero from "@/components/Hero";
import Img from "@/components/Img";
import ProgrammeSwitcher from "@/components/ProgrammeSwitcher";
import Quotes from "@/components/Quotes";
import VideoLightbox from "@/components/VideoLightbox";
import GuideList from "@/components/GuideList";
import ClosingBand from "@/components/ClosingBand";

const FILM = "videos/200-hour-yoga-teacher-training__stream-a29ed5f6.mp4";

const FACTS = {
  "200hr": [["Next training", "July 3 – 30, 2027"], ["Format", "28-day residential"], ["From", "USD $2,800"]],
  "100hr": [["Dates", "May 18 – 30, Nov 9 – 21"], ["Class size", "Max 16 students"], ["Price", "USD $1,999"]],
  hybrid: [["Format", "180 hours online + 5 days"], ["Finish in", "Bali or Australia"], ["From", "$999"]],
  online: [["Courses", "10 trainings + English"], ["Hours", "Yoga Alliance CE (YACEP)"], ["From", "$99"]],
  retreats: [["India", "29 March – 6 April 2027"], ["Japan", "March 28 – April 2"], ["India price", "USD 1,500 all-inclusive"]],
};

const APPLY = {
  "200hr": "/contact?topic=200hr",
  "100hr": "/contact?topic=100hr",
  hybrid: "/contact?topic=hybrid",
  online: "/contact?topic=online",
  retreats: "/contact?topic=india",
};

export default function Home() {
  // "Loka: 'World', 'Universe', 'Plane', 'Realm'. Loka can also mean 'a state of light', 'heaven' or 'the ascension of the soul'."
  const curly = (t) => t.replace(/'(?=\w)/g, "‘").replace(/'/g, "’");
  const [m1, m2] = curly(lokaMeaning).split(/(?<=\.)\s/);
  const guideSlugs = ["what-are-the-7-chakras", "what-are-the-8-limbs-of-yoga", "difference-between-pranayama-and-breathwork"];
  const guides = guideSlugs
    .map((s) => articles.find((a) => a.slug === s))
    .filter(Boolean)
    .map((a) => ({ href: `/journal/${a.slug}`, title: a.title, excerpt: a.excerpt, category: a.category, image: a.image }));

  return (
    <div className="page">
      <Hero
        title="Transform Your Life with Loka Yoga School"
        lead={heroLead}
        images={[
          { src: "images/DSC_0418_1.jpg", alt: "The Bali Yoga Shala at golden hour, looking out over the rice fields" },
          { src: "images/DSC_3567.jpg", alt: "A Loka Yoga School class reaching their arms up in the shala" },
          { src: "images/YC_09458.jpg", alt: "A teacher adjusting students during a training in the shala" },
          { src: "images/DSC_8860.jpg", alt: "Graduates around a flower mandala holding their certificates" },
        ]}
        actions={[
          { href: "/teacher-training-bali", label: "Explore Bali YTT" },
          { href: "/online-courses", label: "Online courses" },
        ]}
        facts={[
          { label: "Yoga Alliance", value: "RYS 200 accredited" },
          { label: "Teaching since", value: String(site.since) },
          { label: "Our shala", value: "Kedungu, Bali" },
          { label: "Google reviews", value: `${site.rating.score} from ${site.rating.count}` },
        ]}
      />

      <section className="wrap statement" aria-label="What Loka means">
        <p data-reveal>
          {m1.replace(/\.$/, "")}
          <span className="thumb"><Img src="images/DSC_0616_1.jpg" alt="" sizes="60px" /></span>
          {". "}
          {m2.replace(/ ‘heaven’ or ‘the ascension of the soul’\.$/, "")}
          <span className="thumb"><Img src="images/YC_1516.jpg" alt="" sizes="60px" /></span>
          {" ‘heaven’ or ‘the ascension of the soul’."}
        </p>
        <div className="statement__aside" data-reveal>
          <p>{aboutIntro.paragraphs[1]} {aboutIntro.paragraphs[2]}</p>
          <Link href="/about" prefetch={false} className="btn btn--outline">About Loka</Link>
        </div>
      </section>

      <ProgrammeSwitcher
        title="Loka Yoga School also offers"
        items={programmes.map((p) => ({ ...p, apply: APPLY[p.key] || "/contact", facts: FACTS[p.key] || [] }))}
      />

      <section className="inset-panel" aria-labelledby="founders-title">
        <div className="inset-panel__grid">
          <div className="inset-panel__left" data-reveal>
            <h2 id="founders-title">{founders.title}</h2>
            <p className="inset-panel__lead">{founders.text.split(/(?<=\.)\s/).slice(0, 2).join(" ")}</p>
            <div className="inset-panel__photo circle" data-unmask>
              <Img src={founders.image} alt="Taryn and Yann, founders of Loka Yoga School" sizes="(max-width: 900px) 86vw, 38vw" />
            </div>
          </div>
          <div className="inset-panel__people" data-reveal-group>
            {founders.people.map((p) => (
              <div key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </div>
            ))}
            <div><Link href="/about#founders" prefetch={false} className="btn btn--light">Meet the founders</Link></div>
          </div>
        </div>
      </section>

      <section className="wrap trio" aria-labelledby="shala-title">
        <div className="trio__shapes" data-reveal-group>
          <div className="zoom"><Img src={shala.images[0]} alt="Inside the Bali Yoga Shala, mats laid out by the windows" sizes="(max-width: 900px) 46vw, 22vw" /></div>
          <div className="circle ringed zoom"><Img src={shala.images[1]} alt="The shala's floor-to-ceiling windows over the rice fields" sizes="(max-width: 900px) 46vw, 22vw" /></div>
          <div className="zoom"><Img src={shala.images[2]} alt="Bolsters and mats ready for class in the shala" sizes="(max-width: 900px) 46vw, 22vw" /></div>
        </div>
        <div className="trio__text" data-reveal>
          <h2 id="shala-title">{shala.title}</h2>
          {shala.paragraphs.map((p) => <p key={p} className="lead">{p}</p>)}
          <Link href="/about#shala" prefetch={false} className="btn btn--outline">Explore the shala</Link>
        </div>
      </section>

      <section className="field field--mist" aria-labelledby="voices-title">
        <div className="wrap">
          <div className="voices__grid">
            <figure className="voices__feature" data-reveal>
              <h2 id="voices-title" className="visually-hidden">Hear it Directly from our Graduates</h2>
              <blockquote>“{featuredQuote.quote.replace(/^[“"]|[”"]$/g, "")}”</blockquote>
              <figcaption>{featuredQuote.name}<span>{featuredQuote.place}</span></figcaption>
            </figure>
            <div className="voices__film" data-reveal>
              <VideoLightbox video={FILM} label="Hear it directly from our graduates: the Loka 200-hour YTT film" />
            </div>
          </div>
          <Quotes items={testimonials} />
          <div className="press" data-reveal>
            <span className="press__label">As seen on</span>
            {press.map((p) => <Img key={p.name} src={p.image} alt={p.name} sizes="160px" />)}
          </div>
        </div>
      </section>

      {guides.length > 0 && (
        <section className="wrap" aria-labelledby="guides-title">
          <div className="head" data-reveal>
            <h2 id="guides-title">Most-read guides</h2>
            <p>Our Loka Yoga Blog is a curated space where Science Meets Spirituality, offering deep dives into yoga anatomy, ancient philosophy, and practical wisdom to support your personal growth and teaching journey.</p>
          </div>
          <GuideList items={guides} />
        </section>
      )}

      <ClosingBand word="APPLY" sentence="Live your dream: the next 200hr YTT in Bali starts July 3, 2027." href="/contact?topic=200hr" />
    </div>
  );
}
