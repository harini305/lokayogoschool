import Link from "next/link";
import { aboutIntro, story, founderBios, teachers, shalaFeatures, values } from "@/data/about";
import PageHead from "@/components/PageHead";
import Img from "@/components/Img";
import DragRow from "@/components/DragRow";
import StickySwap from "@/components/StickySwap";
import RevealCard from "@/components/RevealCard";
import ReadMore from "@/components/ReadMore";
import ClosingBand from "@/components/ClosingBand";

export const metadata = {
  title: "About Loka Yoga School: Founders, Teachers & Shala",
  description: "Loka Yoga School has run yoga teacher trainings in Bali and India since 2016. Meet founders Taryn and Yann, our teachers, and the Bali Yoga Shala in Kedungu.",
};

const first = (t) => t.split(/(?<=[.!?])\s/)[0];

export default function About() {
  const title = aboutIntro.title.replace(/[ऀ-ॿ]+/g, "").trim();
  const shalaItems = shalaFeatures.features.map((f, i) => ({ text: first(f), image: shalaFeatures.images[i % shalaFeatures.images.length], alt: "The Bali Yoga Shala in Kedungu" }));

  return (
    <div className="page">
      <PageHead title={title} lead={aboutIntro.meaning} />

      <section className="wrap split split--wide-text" aria-labelledby="story-title">
        <div data-reveal>
          <h2 id="story-title">{story.title}</h2>
          <p className="lead">{aboutIntro.paragraphs[1]}</p>
          <p className="soft">{story.paragraphs[0]}</p>
        </div>
        <div className="story__shapes" data-reveal-group>
          <div className="story__pill zoom"><Img src={story.images[0]} alt="A training session at Loka Yoga School" sizes="(max-width: 900px) 46vw, 20vw" /></div>
          <div className="circle ringed zoom"><Img src={story.images[1]} alt="Students together at Loka Yoga School" sizes="(max-width: 900px) 46vw, 20vw" /></div>
        </div>
      </section>

      <section className="field field--mist" id="founders" aria-labelledby="founders-h">
        <div className="wrap">
          <div className="head" data-reveal><h2 id="founders-h">The Founders: Where Science Meets Spirituality</h2></div>
          <div className="founders">
            {founderBios.map((f, i) => (
              <article key={f.name} className={`founder${i % 2 ? " founder--rev" : ""}`}>
                <div className="founder__photo" data-unmask>
                  <div className="circle"><Img src={f.image} alt={f.name} sizes="(max-width: 900px) 70vw, 30vw" /></div>
                </div>
                <div data-reveal>
                  <h3 className="founder__name">{f.name}</h3>
                  <p className="person__role">{f.role}</p>
                  <ReadMore paragraphs={f.paragraphs} />
                  <ul className="chips" style={{ marginTop: 14 }}>{f.credentials.map((c) => <li key={c} className="chip chip--white">{c}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap" id="teachers" aria-labelledby="teachers-h">
        <div className="head" data-reveal>
          <h2 id="teachers-h">The Teachers of Loka Yoga</h2>
          <p>Hover or tap a teacher to read their story.</p>
        </div>
        <DragRow label="Teachers of Loka Yoga" className="teachers">
          {teachers.map((t) => <RevealCard key={t.name} name={t.name} role={t.role} bio={t.bio} image={t.image} />)}
        </DragRow>
      </section>

      <section className="wrap" id="shala" aria-labelledby="shala-h">
        <div className="head" data-reveal>
          <h2 id="shala-h">{shalaFeatures.title}</h2>
          <p>{shalaFeatures.text}</p>
        </div>
        <StickySwap items={shalaItems} label="Key features of the Bali Yoga Shala" />
      </section>

      <section className="field field--lagoon" aria-labelledby="values-h">
        <div className="wrap split" style={{ alignItems: "center" }}>
          <div data-reveal>
            <h2 id="values-h">{values.safeSpace}</h2>
            <Img src="icons/image-1-1.png" alt="Progress Pride flag" sizes="120px" className="values__flag" />
          </div>
          <ul className="badges" data-reveal-group aria-label="Accreditation">
            {values.accreditation.map((a) => <li key={a.name}><Img src={a.image} alt={a.name} sizes="140px" /><span>{a.name}</span></li>)}
          </ul>
        </div>
      </section>

      <ClosingBand
        title="Be sure to leave having experienced the transformation of a life time."
        image="images/DSC_0418_1.jpg"
        alt="The Bali Yoga Shala at golden hour"
        href="/contact?topic=200hr"
      />
    </div>
  );
}
