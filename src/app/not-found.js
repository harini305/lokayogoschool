import Link from "next/link";
import { SPIRAL_PATH } from "@/lib/spiralPath";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="page">
      <section className="nf-wrap fit-footer with-header">
        <div className="wrap nf fit-fill">
          <div>
            <h1>This page has wandered off the path</h1>
            <p className="lead" style={{ marginTop: 14 }}>The page you were looking for isn’t here. These will take you back to the practice:</p>
            <div className="btn-row" style={{ marginTop: 24 }}>
              <Link href="/" prefetch={false} className="btn btn--primary">Home</Link>
              <Link href="/teacher-training-bali" prefetch={false} className="btn btn--outline">Bali YTT</Link>
              <Link href="/online-courses" prefetch={false} className="btn btn--outline">Online courses</Link>
              <Link href="/contact" prefetch={false} className="btn btn--outline">Contact</Link>
            </div>
          </div>
          <svg viewBox="0 0 100 100" aria-hidden="true"><path d={SPIRAL_PATH} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
        </div>
      </section>
    </div>
  );
}
