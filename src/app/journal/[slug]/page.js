import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/data/journal";
import Img from "@/components/Img";
import ClosingBand from "@/components/ClosingBand";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) return {};
  return { title: a.title, description: a.excerpt.split(/(?<=\.)\s/)[0] };
}

function Block({ b }) {
  switch (b.type) {
    case "h2": return <h2>{b.text}</h2>;
    case "h3": return <h3>{b.text}</h3>;
    case "ul": return <ul>{b.items.map((i, k) => <li key={k}>{i}</li>)}</ul>;
    case "quote": return <blockquote>{b.text}</blockquote>;
    case "table":
      return (
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Table">
          <table>
            {b.head && <thead><tr>{b.head.map((h, k) => <th key={k} scope="col">{h}</th>)}</tr></thead>}
            <tbody>{b.rows.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      );
    default: return <p>{b.text}</p>;
  }
}

export default async function Article({ params }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <div className="page">
      <article className="wrap article">
        <header data-reveal>
          <p className="guides__cat" style={{ margin: 0 }}>{a.category}</p>
          <h1 style={{ marginTop: 6 }}>{a.title}</h1>
          <div className="article__meta"><span>{a.readMinutes} min read</span><Link href="/journal" prefetch={false} className="text-link">All guides</Link></div>
        </header>
        <div className="article__hero" data-unmask><Img src={a.image} alt="" sizes="(max-width: 800px) 100vw, 720px" priority /></div>
        <div className="prose" style={{ marginTop: 28 }}>
          {a.blocks.map((b, i) => <Block key={i} b={b} />)}
        </div>
        <aside className="article__related">
          <p className="small soft" style={{ margin: 0 }}>Keep learning with Loka</p>
          <Link href={a.related.href} prefetch={false} className="btn btn--primary">{a.related.label}</Link>
        </aside>
      </article>
      <ClosingBand word="LEARN" sentence={a.related.label} href={a.related.href} />
    </div>
  );
}
