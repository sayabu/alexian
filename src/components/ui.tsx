import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ImageIcon } from "lucide-react";
import { assets } from "@/data/assets";
import { research } from "@/data/research";
export function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="eyebrow">
      <span>{number}</span>
      {children}
    </div>
  );
}
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link className="text-link" href={href}>
      {children}
      <ArrowUpRight size={18} />
    </Link>
  );
}
export function Placeholder({
  id,
  compact = false,
}: {
  id: string;
  compact?: boolean;
}) {
  const asset = assets[id];
  if (asset.src)
    return (
      <div className={`approved-image ${compact ? "compact" : ""}`}>
        <Image
          src={asset.src}
          alt={asset.alt}
          sizes={compact ? "(max-width: 650px) 100vw, 33vw" : "(max-width: 650px) 100vw, 60vw"}
          width={asset.ratio === "16:9" ? 1920 : 1200}
          height={asset.ratio === "16:9" ? 1080 : 1200}
        />
      </div>
    );
  return (
    <div
      className={`placeholder ${compact ? "compact" : ""}`}
      role="img"
      aria-label={`Image placeholder: ${asset.alt}`}
    >
      <ImageIcon size={compact ? 24 : 38} strokeWidth={1} />
      <span>
        {id === "hospital-hero"
          ? "Your campus. The starting point."
          : "A human perspective."}
      </span>
      <small>
        IMAGE TO COME · {asset.id}
        <br />
        {asset.ratio} / {asset.pixels}
      </small>
    </div>
  );
}
export function Ref({ id, page = "" }: { id: number; page?: string }) {
  return (
    <sup>
      <a href={`${page}#source-${id}`} aria-label={`Read source ${id}`}>
        [{id}]
      </a>
    </sup>
  );
}
export function Sources({ ids }: { ids: number[] }) {
  return (
    <aside className="sources">
      <h2>Sources & context</h2>
      {research
        .filter((s) => ids.includes(s.id))
        .map((s) => (
          <details key={s.id} id={`source-${s.id}`}>
            <summary>
              {s.id}. {s.title} <span>{s.type}</span>
            </summary>
            <p>
              {s.authors} · {s.publication} · {s.year}
            </p>
            <p>{s.method}</p>
            <p>{s.limitation}</p>
            {s.url && (
              <a href={s.url} target="_blank" rel="noreferrer">
                Read original source ↗
              </a>
            )}
          </details>
        ))}
    </aside>
  );
}
export const roundedMillions = (value: number) =>
  `$${(value / 1_000_000).toFixed(1)}M`;
const equationInputs: {
  title: string;
  text: string;
  tag: string;
  ref: number | null;
}[] = [
  {
    title: "Staff on campus",
    text: "Your staff count, or a federal hospital staffing benchmark",
    tag: "Federal data",
    ref: 6,
  },
  {
    title: "Share without usable signal",
    text: "The one input nobody has measured yet",
    tag: "Survey measures this",
    ref: null,
  },
  {
    title: "44 hours lost a year",
    text: "Per fully affected employee",
    tag: "Industry survey",
    ref: 4,
  },
  {
    title: "Hourly wage",
    text: "Hospital pay in your county, wages only",
    tag: "Federal data",
    ref: 5,
  },
];
export function Equation({
  total,
  sourcePage = "",
}: {
  total: string;
  sourcePage?: string;
}) {
  return (
    <div className="equation-inputs">
      {equationInputs.map((x, i) => (
        <div key={x.title} className={x.ref === null ? "measured" : ""}>
          <span className="tag">{x.tag}</span>
          <strong>{x.title}</strong>
          <p>
            {x.text}
            {x.ref !== null && <Ref id={x.ref} page={sourcePage} />}
          </p>
          <b aria-hidden="true">
            {i < equationInputs.length - 1 ? "×" : "="}
          </b>
        </div>
      ))}
      <div className="equation-total">
        <span className="eyebrow">Potential annual cost</span>
        <strong>{total}</strong>
      </div>
    </div>
  );
}
export function Caveat() {
  return (
    <div className="caveat">
      <strong>How to read this number.</strong>
      <p>
        It is a model, not a measurement, and it assumes no usable signal
        anywhere on campus, so it is the top of the range. Staffing and wages
        come from federal data. The 44 hours a year is a published industry
        estimate, not a figure measured at this campus. A signal survey
        measures your real coverage and replaces the scenario.
      </p>
    </div>
  );
}
