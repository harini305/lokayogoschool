import { site } from "@/data/site";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact Loka Yoga School: Apply or Ask a Question",
  description: "Get in touch with Loka Yoga School. Email admin@lokayogaschool.com or WhatsApp +62 811 3800 1673. We'd love to hear from you.",
};

export default function Contact() {
  return (
    <div className="page">
      <section className="contact fit-footer with-header" aria-labelledby="contact-title">
        <div className="wrap contact__grid fit-fill">
          <div className="contact__panel">
            <h1 id="contact-title">Contact Us</h1>
            <p className="soft">We would love to hear from you and answer any questions you may have about our courses, retreats, programs, teachers, yoga and life!</p>
            <ul className="contact__list">
              <li><span>Email</span><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><span>WhatsApp</span><a href={`https://wa.me/${site.phone.replace(/\D/g, "")}`}>{site.phoneDisplay}</a></li>
              <li><span>Bali Yoga Shala</span>Kedungu, Bali, Indonesia</li>
            </ul>
            <div className="contact__map">
              <iframe
                title="Map: Loka Yoga School, Kedungu, Bali"
                src="https://www.google.com/maps?q=-8.6466082,115.1206743&z=14&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <div className="contact__form">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
