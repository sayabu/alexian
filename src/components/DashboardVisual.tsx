// A redrawn, illustrative version of MCA's project dashboard. The figures are
// examples, not data from any client project.

const overview = [
  ["96", "Remote units"],
  ["150", "Antennas"],
  ["4,200 ft", "Coax cable"],
  ["31K ft", "Fiber cable"],
];

const progress: [string, number, string][] = [
  ["Remote units installed", 100, "var(--yellow)"],
  ["Antennas installed", 92, "var(--coral)"],
  ["Coax pulled & tested", 85, "var(--blue)"],
  ["Backbone fiber pulled", 78, "var(--yellow)"],
  ["Fiber connectorized", 64, "var(--coral)"],
  ["Fiber tests passed", 55, "var(--blue)"],
];

const pace = { needed: 2.8, current: 3.6, max: 4 };

function Donut({ value, color }: { value: number; color: string }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r={r} fill="none" stroke="#e6e4dc" strokeWidth="8" />
      <circle
        cx="32"
        cy="32"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeDasharray={`${(value / 100) * c} ${c}`}
        transform="rotate(-90 32 32)"
      />
      <text x="32" y="37" textAnchor="middle">
        {value}%
      </text>
    </svg>
  );
}

export function DashboardVisual() {
  return (
    <figure className="dashboard-visual">
      <div className="dash-head">
        <strong>DAS progress overview</strong>
        <span>Example dashboard · illustrative figures</span>
      </div>
      <dl className="dash-overview">
        {overview.map(([v, l]) => (
          <div key={l}>
            <dt>{l}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="dash-body">
        <ul className="dash-donuts">
          {progress.map(([label, value, color]) => (
            <li key={label}>
              <Donut value={value} color={color} />
              <span>{label}</span>
            </li>
          ))}
        </ul>
        <div className="dash-pace">
          <strong>Pace per day</strong>
          <div className="dash-bars">
            {[
              ["Needed", pace.needed],
              ["Current", pace.current],
            ].map(([label, v]) => (
              <div key={label as string}>
                <span
                  className={label === "Current" ? "current" : ""}
                  style={{ height: `${((v as number) / pace.max) * 100}%` }}
                >
                  {(v as number).toFixed(1)}
                </span>
                <small>{label}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="sr-only">
        Example dashboard showing system totals, six completion percentages and
        the pace needed compared with the current daily pace.
      </figcaption>
    </figure>
  );
}
