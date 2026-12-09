import Link from "next/link";
import { aboutIntro, story, founderBios, teachers, shalaFeatures, values } from "@/data/about";
import PageHead from "@/components/PageHead";
import Img from "@/components/Img";
import DragRow from "@/components/DragRow";
import StickySwap from "@/components/StickySwap";
import ClosingBand from "@/components/ClosingBand";

export const metadata = {
  title: "About Loka Yoga School: Founders, Teachers & Shala",
  description: "Loka Yoga School has run yoga teacher trainings in Bali and India since 2016. Meet founders Taryn and Yann, our teachers, and the Bali Yoga Shala in Kedungu.",
};

export default function About() {
  const title = aboutIntro.title.replace(/[ऀ-ॿ]+/g, "").trim(); // keep to the two site fonts (no Devanagari fallback)
  const shalaItems = shalaFeatures.features.map((f, i) => ({
    text: f,
    image: shalaFeatures.images[i % shalaFeatures.images.length],
    alt: "The Bali Yoga Shala in Kedungu",
  }));

  return (
    <div className="page">
      <PageHead title={title} lead={aboutIntro.meaning} />

      <section className="wrap split split--wide-text" aria-labelledby="story-title">
        <div data-reveal>
          <h2 id="story-title">{story.title}</h2>
          {aboutIntro.paragraphs.slice(0, 2).map((p) => <p key={p} className="soft">{p}</p>)}
          {story.paragraphs.slice(0, 1).map((p) => <p key={p} className="lead">{p}</p>)}
        </div>
        <div className="story__shapes" data-reveal-group>
          <div className="story__pill zoom"><Img src={story.images[0]} alt="A training session at Loka Yoga School" sizes="(max-width: 900px) 46vw, 20vw" /></div>
          <div className="circle ringed zoom"><Img src={story.images[1]} alt="Students together at Loka Yoga School" sizes="(max-width: 900px) 46vw, 20vw" /></div>
        </div>
      </section>

      <section className="field field--mist" id="founders" aria-labelledby="founders-h">
        <div className="wrap">
          <div className="head" data-reveal>
            <h2 id="founders-h">The Founders: Where Science Meets Spirituality</h2>
            <p>{story.paragraphs[1] || aboutIntro.paragraphs[2]}</p>
          </div>
          <div className="founders">
            {founderBios.map((f, i) => (
              <article key={f.name} className={`founder${i % 2 ? " founder--rev" : ""}`}>
                <div className="founder__photo" data-unmask>
                  <div className="circle"><Img src={f.image} alt={f.name} sizes="(max-width: 900px) 70vw, 30vw" /></div>
                </div>
                <div data-reveal>
                  <h3 className="founder__name">{f.name}</h3>
                  <p className="person__role">{f.role}</p>
                  {f.paragraphs.slice(0, f.paragraphs.slice(0, 2).join(" ").length < 600 ? 3 : 2).map((p) => <p key={p} className="soft">{p}</p>)}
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
          <p>“The teachers at Loka Yoga School are simply world-class experts, extremely knowledgeable and go above and beyond to ensure this is the experience of a lifetime!”</p>
        </div>
        <DragRow label="Teachers of Loka Yoga" className="teachers">
          {teachers.map((t) => (
            <article key={t.name} className="teacher lift">
              <div className="teacher__photo"><Img src={t.image} alt={t.name} sizes="300px" /></div>
              <h3>{t.name}</h3>
              {t.role && <p className="person__role">{t.role}</p>}
              <p className="small soft">{t.bio}</p>
            </article>
          ))}
        </DragRow>
      </section>

      <section className="wrap" id="shala" aria-labelledby="shala-h">
        <div className="head" data-reveal>
          <h2 id="shala-h">{shalaFeatures.title}</h2>
          <p>{shalaFeatures.text}</p>
        </div>
        <StickySwap
          items={shalaItems}
          label="Key features of the Bali Yoga Shala"
        />
      </section>

      <section className="field field--lagoon" aria-labelledby="values-h">
        <div className="wrap split" style={{ alignItems: "center" }}>
          <div data-reveal>
            <h2 id="values-h">{values.safeSpace}</h2>
            <Img src="icons/image-1-1.png" alt="Progress Pride flag" sizes="120px" className="values__flag" />
            <Link href="/contact" prefetch={false} className="btn btn--light" style={{ marginTop: 20 }}>Contact us</Link>
          </div>
          <ul className="badges" data-reveal-group aria-label="Accreditation">
            {values.accreditation.map((a) => (
              <li key={a.name}><Img src={a.image} alt={a.name} sizes="140px" /><span>{a.name}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingBand word="APPLY" sentence="Be sure to leave having experienced the transformation of a life time." href="/contact?topic=200hr" />
    </div>
  );
}
