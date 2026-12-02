import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { hospital, money } from "@/data/hospital";
import { CTA } from "@/components/interactive";
import {
  Caveat,
  Equation,
  Ref,
  SectionLabel,
  Sources,
  TextLink,
} from "@/components/ui";
export const metadata: Metadata = { title: "Evidence & Method" };

const inputs: [string, string, string, number | null][] = [
  [
    "Staff on campus",
    "Your own FTE count. If none is given, the federal benchmark of 628 sq ft of hospital space per worker.",
    "Federal data",
    6,
  ],
  [
    "Hourly wage",
    "Average annual pay for hospitals in your county, divided by 2,080 hours. Wages only, without benefits, so the estimate stays conservative.",
    "Federal data",
    5,
  ],
  [
    "Hours lost a year",
    "44 hours per fully affected employee, from a survey of 500 managers.",
    "Industry survey",
    4,
  ],
  [
    "Share without usable signal",
    "Calculated building by building. Today it is a scenario; the signal survey replaces it with measurements.",
    "Survey measures this",
    null,
  ],
];

export default function Evidence() {
  return (
    <div className="support wrap">
      <TextLink href="/">Back to your briefing</TextLink>
      <SectionLabel number="02">EVIDENCE & METHOD</SectionLabel>
      <h1>
        The evidence
        <br />
        <em>behind the estimate.</em>
      </h1>
      <p className="lead intro">
        Four inputs, multiplied. Three come from published data. The fourth,
        your coverage, is what the signal survey measures.
      </p>

      <Equation total={money(hospital.finance.annual)} />
      <p className="five-year-line">
        Over five years, if nothing changes:{" "}
        <strong>{money(hospital.finance.fiveYear)}</strong> (not discounted).
      </p>

      <div className="section">
        <h2>Where each input comes from.</h2>
        <div className="source-table" role="table" aria-label="Model inputs">
          <div role="row" className="source-head">
            <span role="columnheader">Input</span>
            <span role="columnheader">Source</span>
            <span role="columnheader">Type</span>
          </div>
          {inputs.map(([input, text, type, ref]) => (
            <div role="row" key={input}>
              <strong role="cell">{input}</strong>
              <p role="cell">
                {text}
                {ref !== null && <Ref id={ref} />}
              </p>
              <span role="cell" className="tag">
                {type}
              </span>
            </div>
          ))}
        </div>
        <p>
          The equation follows the Quiet Financial Loss Calculator, methodology
          version 2.0.
          <Ref id={7} />{" "}
          <a
            className="text-link"
            href="https://losscalculator.vercel.app"
            target="_blank"
            rel="noreferrer"
          >
            Run your own numbers <ArrowUpRight size={18} />
          </a>
        </p>
        <Caveat />
      </div>

      <div className="section">
        <h2>
          Why time gets lost.
        </h2>
        <p className="lead">
          These studies explain how a weak signal turns into lost time and
          stress. They are not hospital measurements, and the estimate does not
          use their percentages.
        </p>
        <div className="science-grid">
          <article className="yellow">
            <strong className="science-stat">60%</strong>
            <h3>Step outside to make a call.</h3>
            <p>
              Share of 2,000 UK workers who reported leaving the building to
              make a call.
              <Ref id={1} />
            </p>
            <span className="tag">Industry survey</span>
          </article>
          <article className="blue">
            <strong className="science-stat">Focus</strong>
            <h3>An unanswered phone distracts.</h3>
            <p>
              People unable to answer a ringing phone reported more anxiety and
              did worse on a word task.
              <Ref id={2} />
            </p>
            <span className="tag">Peer-reviewed study</span>
          </article>
          <article className="coral">
            <strong className="science-stat">Stress</strong>
            <h3>Interruptions raise strain.</h3>
            <p>
              Interrupted workers reported more stress, frustration and effort.
              <Ref id={3} />
            </p>
            <span className="tag">Peer-reviewed study</span>
          </article>
        </div>
      </div>

      <div className="evidence-note">
        <h2>A higher scenario.</h2>
        <p>
          The calculator can add a 1% attention allowance (20.8 hours), for
          64.8 hours a year in total. We leave it out of the headline because
          it may overlap with the direct time already counted.
          <Ref id={7} />
        </p>
      </div>

      <div className="support-close">
        <h2>
          Evidence frames the question.
          <br />
          The survey answers it.
        </h2>
        <CTA />
      </div>
      <Sources ids={[1, 2, 3, 4, 5, 6, 7]} />
    </div>
  );
}
