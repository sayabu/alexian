import { ArrowDown, ArrowUpRight, Clock3, FileText, ScanLine, UserRound } from "lucide-react";
import { hospital, money } from "@/data/hospital";
import { CTA, ContactForm } from "@/components/interactive";
import {
  Caveat,
  Equation,
  Placeholder,
  SectionLabel,
  TextLink,
  roundedMillions,
} from "@/components/ui";

const annual = roundedMillions(hospital.finance.annual);

const moments = [
  {
    id: "human-clinician",
    tag: "STAFF TIME",
    title: "Time that adds up.",
    text: "Stepping outside, retrying a call, walking to a window. Each workaround takes minutes out of the working day.",
  },
  {
    id: "human-family",
    tag: "PATIENTS & VISITORS",
    title: "Families wait for news.",
    text: "A visitor expecting an update has to choose between staying close and stepping outside for signal.",
  },
  {
    id: "human-parent",
    tag: "URGENT MESSAGES",
    title: "Some calls can’t wait.",
    text: "When a school, a family member or a colleague is trying to get through, a dead zone adds worry to an important moment.",
  },
];

const paths = [
  {
    title: "Optimize",
    text: "Improve the performance of an existing system where the findings support it.",
  },
  {
    title: "Modernize selectively",
    text: "Update the elements that need attention and retain what still works.",
  },
  {
    title: "Replace when justified",
    text: "Consider replacement when measured needs and system limitations warrant it.",
  },
  {
    title: "Combine solutions",
    text: "Match approaches to different buildings, spaces and carrier requirements.",
  },
];

const survey = [
  {
    icon: UserRound,
    title: "Who",
    text: "One MCA technician walks your campus with a signal scanner.",
  },
  {
    icon: Clock3,
    title: "How long",
    text: "About one week, from data collection to finished report.",
  },
  {
    icon: ScanLine,
    title: "What you get",
    text: "Heat maps showing where signal is strong and where it is weak.",
  },
  {
    icon: FileText,
    title: "Cost",
    text: "Affordable. Pricing on request.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero wrap" id="briefing">
        <div className="briefing-meta">
          <span>
            <i /> A PERSONALIZED EXECUTIVE BRIEFING
          </span>
          <span>ELK GROVE VILLAGE, IL</span>
        </div>
        <div className="campus-hero">
          <p className="eyebrow">PREPARED FOR YOUR CAMPUS</p>
          <h1>
            Ascension <span>Alexian Brothers</span>
          </h1>
          <p className="hero-address">
            {hospital.name} · {hospital.address}
          </p>
          <Placeholder id="hospital-hero" />
        </div>
        <div className="hero-grid campus-intro">
          <h2>
            The signal is missing.
            <br />
            <em>The cost isn’t.</em>
          </h2>
          <div>
            <p className="hero-copy">
              Poor cellular coverage could be costing this campus about
            </p>
            <p className="hero-figure">
              {annual}
              <span>a year in staff time</span>
            </p>
            <p className="hero-sub">
              A modeled estimate. A signal survey tells you the real figure.
            </p>
            <CTA />
            <a href="#the-number" className="hero-jump">
              See where the number comes from <ArrowDown size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="section wrap" id="how-loss-happens">
        <SectionLabel number="01">HOW THE LOSS HAPPENS</SectionLabel>
        <div className="section-heading">
          <h2>
            A small interruption.
            <br />A quiet, daily cost.
          </h2>
          <p>
            Nobody files a report when a call drops. The cost shows up as lost
            minutes, longer waits and missed messages.
          </p>
        </div>
        <div className="story-grid">
          {moments.map((m) => (
            <article key={m.id}>
              <Placeholder id={m.id} compact />
              <div className="story-copy">
                <span className="eyebrow">{m.tag}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="fine-print">
          Illustrations, not people at this hospital.
        </p>
      </section>

      <section className="finance-band" id="the-number">
        <div className="wrap section">
          <SectionLabel number="02">WHERE THE NUMBER COMES FROM</SectionLabel>
          <div className="section-heading">
            <h2>
              Four inputs.
              <br />
              One equation.
            </h2>
            <p>
              Three inputs come from published data. The fourth, how much of
              your campus lacks usable signal, is what the survey measures.
            </p>
          </div>
          <Equation
            total={money(hospital.finance.annual)}
            sourcePage="/evidence"
          />
          <p className="five-year-line">
            Over five years, if nothing changes:{" "}
            <strong>{money(hospital.finance.fiveYear)}</strong> (not
            discounted).
          </p>
          <Caveat />
          <div className="link-row">
            <TextLink href="/evidence">See the evidence and method</TextLink>
            <a
              className="text-link"
              href="https://losscalculator.vercel.app"
              target="_blank"
              rel="noreferrer"
            >
              Run your own numbers <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <section className="section wrap" id="technical-paths">
        <SectionLabel number="03">
          THE RIGHT PATH DEPENDS ON THE EVIDENCE
        </SectionLabel>
        <div className="section-heading">
          <h2>
            Aging doesn’t always
            <br />
            mean replacing.
          </h2>
          <p>
            An existing distributed antenna system (DAS) may have useful life
            left. Site evidence should determine the next step.
          </p>
        </div>
        <div className="option-grid">
          {paths.map((p, i) => (
            <article key={p.title}>
              <span className="option-number">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
        <p className="path-summary">
          We measure your coverage, diagnose the gaps, model the cost and only
          then recommend a solution, so you can decide with confidence before
          committing to equipment.
        </p>
      </section>

      <section className="process-band" id="survey">
        <div className="wrap section">
          <SectionLabel number="04">THE SIGNAL SURVEY</SectionLabel>
          <h2>
            One week.
            <br />A map of your signal.
          </h2>
          <div className="process-grid">
            {survey.map((s) => (
              <article key={s.title}>
                <div>
                  <s.icon size={30} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
          <TextLink href="/why-mca">Meet the people behind the survey</TextLink>
        </div>
      </section>

      <section className="contact-band" id="contact">
        <div className="wrap section contact-grid">
          <div>
            <SectionLabel number="05">
              FIND OUT WHAT YOUR SIGNAL IS REALLY DOING
            </SectionLabel>
            <h2>
              Request a{" "}
              <br />
              <em>Signal Survey</em>
            </h2>
            <p>
              Before investing in a solution, measure the problem. Tell us how
              to reach you and we’ll arrange the survey.
            </p>
            <p>
              The survey may show your existing system only needs tuning, and
              we recommend equipment only if the measurements call for it.
            </p>
          </div>
          <div>
            <ContactForm
              configured={Boolean(process.env.CONTACT_WEBHOOK_URL)}
            />
          </div>
        </div>
      </section>
    </>
  );
}
