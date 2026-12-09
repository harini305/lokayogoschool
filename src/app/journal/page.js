import { articles } from "@/data/journal";
import GuideList from "@/components/GuideList";
import ClosingBand from "@/components/ClosingBand";

export const metadata = {
  title: "Loka Yoga Blog",
  description: "A curated space where Science Meets Spirituality: deep dives into yoga anatomy, ancient philosophy, and practical wisdom for your practice and teaching.",
};

export default function Journal() {
  return (
    <div className="page">
      <section className="wrap journal" aria-labelledby="journal-title">
        <GuideList
          className="guides--journal"
          intro={(
            <div className="journal__intro">
              <h1 id="journal-title">Loka Yoga Blog</h1>
              <p className="lead">Our Loka Yoga Blog is a curated space where Science Meets Spirituality, offering deep dives into yoga anatomy, ancient philosophy, and practical wisdom to support your personal growth and teaching journey.</p>
            </div>
          )}
          items={articles.map((a) => ({ href: `/journal/${a.slug}`, title: a.title, excerpt: a.excerpt.split(/(?<=\.)\s/)[0], category: `${a.category}, ${a.readMinutes} min`, image: a.image }))}
        />
      </section>
      <ClosingBand word="LEARN" sentence="Internationally certified courses, led by experts, taking you on a journey of transformation and setting you up for success, no matter where in the world you are!" href="/online-courses" />
    </div>
  );
}
