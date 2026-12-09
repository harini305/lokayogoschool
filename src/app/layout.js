import localFont from "next/font/local";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/components.css";
import "@/styles/pages.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Motion from "@/components/Motion";

const marcellus = localFont({
  src: [{ path: "../fonts/marcellus-latin-400.woff2", weight: "400", style: "normal" }],
  variable: "--font-marcellus",
  display: "swap",
});

const urbanist = localFont({
  src: [{ path: "../fonts/urbanist-latin-wght.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-urbanist",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://lokayogaschool.vercel.app"),
  title: {
    default: "Loka Yoga School | Yoga, Breathwork & Meditation in Bali",
    template: "%s | Loka Yoga School",
  },
  description:
    "Yoga Alliance RYS 200 accredited school in Kedungu, Bali. 200hr & 100hr YTT, online certifications, and retreats. Where Science Meets Spirituality.",
  icons: { icon: "/favicon-32.png", apple: "/apple-icon.png" },
};

export const viewport = { themeColor: "#ffffff" };

const prePaint = `
document.documentElement.classList.add('js');
try{history.scrollRestoration='manual'}catch(e){}
setTimeout(function(){if(!window.__lokaMotion){document.documentElement.classList.remove('js')}},2500);
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${marcellus.variable} ${urbanist.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prePaint }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <Motion />
      </body>
    </html>
  );
}
