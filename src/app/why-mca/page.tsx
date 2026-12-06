import type { Metadata } from "next";
import Image from "next/image";
import { Mail, Phone, ShieldPlus } from "lucide-react";
import { CTA } from "@/components/interactive";
import { DashboardVisual } from "@/components/DashboardVisual";
import { SectionLabel, TextLink } from "@/components/ui";
import {
  caseStudies,
  frameworkFeatures,
  hospitals,
  mcaStats,
  mobileReporting,
  salesContact,
} from "@/data/mca";

export const metadata: Metadata = { title: "Why MCA" };

export default function Why() {
  return (
    <div className="support wrap why-mca">
      <TextLink href="/">Back to your briefing</TextLink>
      <SectionLabel number="05">WHY MCA</SectionLabel>
      <h1>
        A proven{" "}
        <br />
        <em>healthcare DAS</em> partner.
      </h1>
      <p className="lead intro">
        Cellular, public safety and CBRS DAS, and private networks, built for
        hospitals.
      </p>

      <section aria-label="MCA by the numbers">
        <ul className="mca-stats">
          {mcaStats.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
        <p className="fine-print">
          Engineers with Level 1–3 certifications, including two PhDs.
        </p>
      </section>

      <section className="why-section" id="proven-at-scale">
        <span className="eyebrow">PROVEN AT SCALE</span>
        <h2>Large campuses, delivered on time.</h2>
        <div className="case-grid">
          {caseStudies.map((c) => (
            <article key={c.name}>
              <Image
                src={c.image}
                alt={c.alt}
                width={880}
                height={550}
                sizes="(max-width: 900px) 100vw, 50vw"
              />
              <div>
                <span className="tag">{c.name}</span>
                <h3>{c.headline}</h3>
                <ul className="case-facts">
                  {c.facts.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <p>{c.text}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="why-note">
          At DFW Airport Terminal D, MCA’s project execution earned us the
          opportunity to deliver Terminal B.
        </p>
      </section>

      <section className="why-section" id="healthcare-experience">
        <span className="eyebrow">HEALTHCARE EXPERIENCE</span>
        <h2>450+ healthcare DAS projects.</h2>
        <div className="ascension-card">
          <strong>Ascension Healthcare</strong>
          <span>15+ campuses and counting</span>
        </div>
        <p className="why-caption">
          A few of the hospitals where we have worked.
        </p>
        <ul className="hospital-grid">
          {hospitals.map(([name, place]) => (
            <li key={name}>
              <strong>{name}</strong>
              <span>{place}</span>
            </li>
          ))}
        </ul>
        <p className="why-caption">
          Plus many other VA hospitals across the country.
        </p>
        <div className="infection-note">
          <ShieldPlus size={28} aria-hidden="true" />
          <p>
            <strong>Built for working hospitals.</strong> We work within
            ICRA/PCRA infection-control programs, with containment enclosures
            and HEPA carts on site.
          </p>
        </div>
      </section>

      <section className="why-section" id="project-management">
        <span className="eyebrow">MCA’S UNIQUE PROJECT MANAGEMENT FRAMEWORK</span>
        <h2>
          Complete visibility.
          <br />
          Zero guesswork.
        </h2>
        <div className="framework-grid">
          {frameworkFeatures.map((f, i) => (
            <article key={f.title}>
              <span className="option-number">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
        <DashboardVisual />
        <div className="mobile-reporting">
          <div>
            <h3>Mobile app reporting, built in-house.</h3>
            <p>
              For large campuses we build our own mobile app, so every
              stakeholder sees real-time progress from the field.
            </p>
            <p className="why-proof">
              300+ consecutive days of daily construction updates to BJC
              leadership.
            </p>
          </div>
          <ul>
            {mobileReporting.map(([title, text]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="support-close why-close">
        <h2>
          Our project management framework is how MCA turns complexity into{" "}
          <em>predictable execution.</em>
        </h2>
        <div className="contact-card">
          <span className="eyebrow">YOUR MCA CONTACT</span>
          <strong>{salesContact.name}</strong>
          <span>{salesContact.title}</span>
          <span className="contact-team">{salesContact.team}</span>
          <a href={`tel:+1${salesContact.phone.replaceAll(".", "")}`}>
            <Phone size={16} aria-hidden="true" /> {salesContact.phone}
          </a>
          <a href={`mailto:${salesContact.email}`}>
            <Mail size={16} aria-hidden="true" /> {salesContact.email}
          </a>
        </div>
        <CTA />
      </div>
    </div>
  );
}
