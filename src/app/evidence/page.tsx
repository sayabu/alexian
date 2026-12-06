import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { hospital, money } from "@/data/hospital";
import { voices } from "@/data/voices";
import { CTA } from "@/components/interactive";
import { Caveat, Ref, SectionLabel, Sources, TextLink } from "@/components/ui";
export const metadata: Metadata = { title: "Evidence & Method" };

const f = hospital.finance;
const n = (v: number) => Math.round(v).toLocaleString("en-US");

const rows: {
  input: string;
  value: string;
  source: string;
  type: string;
  ref: number | null;
  measured?: boolean;
}[] = [
  {
    input: "Staff on campus",
    value: n(f.inputs.staff),
    source: `${n(f.inputs.squareFeet)} sq ft ÷ 628 sq ft per hospital worker, the federal staffing benchmark.`,
    type: "Federal data",
    ref: 6,
  },
  {
    input: "Share without usable signal",
    value: `${f.inputs.uncoveredShare * 100}%`,
    source:
      "A scenario: no usable signal anywhere on campus. The signal survey measures the real share.",
    type: "Survey measures this",
    ref: null,
    measured: true,
  },
  {
    input: "Hours lost a year",
    value: `${f.inputs.hours} hrs`,
    source:
      "Per affected employee, from a 2019 survey of 500 managers across five sectors, including healthcare.",
    type: "Industry survey",
    ref: 4,
  },
  {
    input: "Hourly wage",
    value: `$${f.inputs.hourlyWage.toFixed(2)}`,
    source: `${money(f.inputs.annualPay)} average annual hospital pay in ${f.inputs.wageArea}, 2025, ÷ 2,080 hours.`,
    type: "Federal data",
    ref: 5,
  },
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

      <section className="section" id="calculation">
        <h2>The Alexian calculation.</h2>
        <div className="calc-table" role="table" aria-label="Model inputs">
          <div role="row" className="calc-head">
            <span role="columnheader">Input</span>
            <span role="columnheader">Value</span>
            <span role="columnheader">Source</span>
            <span role="columnheader">Type</span>
          </div>
          {rows.map((r) => (
            <div
              role="row"
              key={r.input}
              className={r.measured ? "measured" : ""}
            >
              <strong role="cell">{r.input}</strong>
              <b role="cell" className="calc-value">
                {r.value}
              </b>
              <p role="cell">
                {r.source}
                {r.ref !== null && <Ref id={r.ref} />}
              </p>
              <span role="cell" className="tag">
                {r.type}
              </span>
            </div>
          ))}
          <div role="row" className="calc-total">
            <strong role="cell">Possible annual cost</strong>
            <b role="cell" className="calc-value">
              {money(f.annual)}
            </b>
            <p role="cell">
              {money(f.fiveYear)} over five years if nothing changes (not
              discounted).
            </p>
            <span role="cell" />
          </div>
        </div>
        <p>
          Calculated with the Quiet Financial Loss Calculator, methodology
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
      </section>

      <section className="section" id="conservative">
        <h2>Conservative by design.</h2>
        <ul className="conservative-list">
          <li>
            <strong>Wages only.</strong> Benefits and overhead are left out, so
            the hourly value is lower than the full cost of staff time.
            <Ref id={5} />
          </li>
          <li>
            <strong>One shift of staff.</strong> The benchmark counts main-shift
            workers only, with no adjustment for a hospital that runs around
            the clock. Building codes assume two to three times as many people
            in a building this size.
            <Ref id={8} />
          </li>
          <li>
            <strong>Direct time only.</strong> An optional attention allowance
            would raise the figure to {money(f.withAllowance)} a year. We leave
            it out.
            <Ref id={7} />
          </li>
        </ul>
        <Caveat />
      </section>

      <section className="section" id="voices">
        <h2>What people told us.</h2>
        <div className="voice-grid">
          {voices.map((v) => (
            <figure key={v.who}>
              <blockquote>“{v.quote}”</blockquote>
              <figcaption>{v.who}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section" id="why-time">
        <h2>Why time gets lost.</h2>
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
            <h3>An unanswered phone distracts.</h3>
            <p>
              People unable to answer a ringing phone reported more anxiety and
              did worse on a word task.
              <Ref id={2} />
            </p>
            <span className="tag">Peer-reviewed study</span>
          </article>
          <article className="coral">
            <h3>Interruptions raise strain.</h3>
            <p>
              Interrupted workers reported more stress, frustration and effort.
              <Ref id={3} />
            </p>
            <span className="tag">Peer-reviewed study</span>
          </article>
        </div>
      </section>

      <div className="support-close">
        <h2>
          Evidence frames the question.
          <br />
          The survey answers it.
        </h2>
        <CTA />
      </div>
      <Sources ids={[1, 2, 3, 4, 5, 6, 7, 8]} />
    </div>
  );
}
