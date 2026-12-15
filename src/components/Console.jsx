import { useRef, useState } from "react";
import styles from "../style";
import { consoleCases, consoleLog } from "../constants";
import { CropMarks, SectionHead, Tag } from "./Button";

const caseOwners = ["M. Okafor", "A. Silva", "J. Chen", "R. Patel"];

const entities = [
  { name: "northwind.com", note: "primary domain", meta: "126 surfaces · 2 cases", state: "protected", tone: "ok" },
  { name: "@northwind", note: "primary handle", meta: "48 surfaces · 1 case", state: "watching", tone: "muted" },
  { name: "northwind app", note: "iOS + Android", meta: "22 surfaces · 1 case", state: "clone found", tone: "accent" },
  { name: "northwind event", note: "venue, Berlin", meta: "9 surfaces · 0 cases", state: "quiet", tone: "muted" },
];

const fleet = [
  { name: "recon.v14", note: "surface sweep", meta: "1,204 tasks · 42% load", state: "active", tone: "ok" },
  { name: "attribution.v9", note: "infrastructure", meta: "318 tasks · 68% load", state: "active", tone: "ok" },
  { name: "takedown.v21", note: "enforcement", meta: "22 filings · 31% load", state: "filing", tone: "accent" },
  { name: "verify.v6", note: "confirmation", meta: "4 checks · 4% load", state: "idle", tone: "muted" },
];

const reports = [
  { name: "Cluster 22 dismantled", note: "case_1042 · 2 pages", meta: "signed by M. Okafor · 04:18", state: "signed", tone: "ok" },
  { name: "Lookalike sweep, week 49", note: "brand · 14 artifacts", meta: "draft · 03:02", state: "draft", tone: "warn" },
  { name: "Executive exposure review", note: "executive · 4 artifacts", meta: "signed by A. Silva · 22:41", state: "signed", tone: "ok" },
];

const nodes = [
  { x: 50, y: 120, label: "seed.post", side: "right" },
  { x: 190, y: 55, label: "northwind-login.top", side: "right" },
  { x: 190, y: 185, label: "host / as14061", side: "right" },
  { x: 330, y: 120, label: "kit / otp-relay", side: "right" },
  { x: 470, y: 60, label: "actor.cluster_22", side: "left", accent: true },
  { x: 470, y: 180, label: "channel / support", side: "left" },
];

const edges = [
  "M50 120L190 55",
  "M50 120L190 185",
  "M190 55L330 120",
  "M190 185L330 120",
  "M330 120L470 180",
];

const ConsoleGraph = () => (
  <svg
    viewBox="0 0 560 250"
    className="h-auto w-full min-w-[520px]"
    role="img"
    aria-label="Case graph linking a social post to a lookalike domain, a host, a phishing kit, an actor cluster and a support channel"
  >
    <g stroke="#3A372F" strokeWidth="1" strokeDasharray="2 4">
      {edges.map((d) => (
        <path key={d} d={d} />
      ))}
    </g>
    <path d="M330 120L470 60" stroke="#FF4D00" strokeOpacity="0.75" strokeWidth="1" strokeDasharray="2 4" />

    {nodes.map((n) => (
      <g key={n.label}>
        {n.accent ? (
          <>
            <circle cx={n.x} cy={n.y} r="12" fill="none" stroke="#FF4D00" strokeDasharray="2 3" />
            <rect x={n.x - 4} y={n.y - 4} width="8" height="8" fill="#FF4D00" />
          </>
        ) : (
          <rect x={n.x - 3.5} y={n.y - 3.5} width="7" height="7" fill="#F2F0ED" />
        )}
        <text
          x={n.side === "left" ? n.x - 18 : n.x + 12}
          y={n.y + 3.5}
          textAnchor={n.side === "left" ? "end" : "start"}
          fill={n.accent ? "#FF4D00" : "#A5A197"}
          fontFamily="'Open Sans', sans-serif"
          fontSize="9.5"
          letterSpacing="0.6"
        >
          {n.label.toUpperCase()}
        </text>
      </g>
    ))}

    <text
      x="330"
      y="218"
      textAnchor="middle"
      fill="#FF4D00"
      fontFamily="'Open Sans', sans-serif"
      fontSize="8"
      letterSpacing="1.2"
    >
      TAKEDOWN FILED / REGISTRAR
    </text>
  </svg>
);

const tabs = ["Overview", "Cases", "Entities", "Fleet", "Reports"];

const slug = (s) => s.toLowerCase();

const Row = ({ title, note, meta, state, tone }) => (
  <li className="flex items-start justify-between gap-4 border-b border-night-line px-4 py-4">
    <div className="min-w-0">
      <p className="truncate font-mono text-[11px] text-night-text">{title}</p>
      <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-night-muted">
        {note}
      </p>
      <p className="mt-1 font-mono text-[9px] text-[#7E7A70]">{meta}</p>
    </div>
    <Tag tone={tone} dot onDark>
      {state}
    </Tag>
  </li>
);

const Console = () => {
  const [active, setActive] = useState("Overview");
  const [selectedCase, setSelectedCase] = useState(0);
  const tabRefs = useRef([]);

  const onTabKey = (e, i) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next =
      e.key === "ArrowRight" ? (i + 1) % tabs.length : (i - 1 + tabs.length) % tabs.length;
    setActive(tabs[next]);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="console"
      className="relative overflow-hidden border-t border-night-line bg-night py-16 text-night-text sm:py-20 lg:py-28"
    >
      <div aria-hidden="true" className="lattice-dark pointer-events-none absolute inset-0 opacity-40" />

      <div className={`${styles.container} relative`}>
        <SectionHead label="app // nexcy_console" index="08" aside="The product" onDark />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.025em] text-night-text">
            One console. Detection to dismantled.
          </h2>
          <p className="text-[16px] leading-[1.65] text-night-muted">
            Every case has an owner, a state and a receipt. Agents do the work,
            humans keep the judgment, and nothing closes without a confirmation.
          </p>
        </div>

        <figure className="mt-12">
          <div className="relative overflow-hidden rounded-panel border border-night-line bg-night-raised">
            <CropMarks className="text-accent" />
            {/* title bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-night-line px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-night-muted">
              <span className="flex items-center gap-2 text-night-text">
                <span className="grid h-4 w-4 place-items-center border border-night-line">
                  <span aria-hidden="true" className="h-1 w-1 bg-accent" />
                </span>
                nexcy // console
              </span>
              <span className="flex items-center gap-4">
                <span className="hidden sm:inline">entity: northwind</span>
                <span className="flex items-center gap-1.5 text-accent">
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent animate-blink" />
                  live
                </span>
              </span>
            </div>

            {/* tabs */}
            <div
              role="tablist"
              aria-label="Console views"
              className="flex items-center overflow-x-auto border-b border-night-line px-2"
            >
              {tabs.map((tab, i) => (
                <button
                  key={tab}
                  ref={(el) => (tabRefs.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`tab-${slug(tab)}`}
                  aria-selected={active === tab}
                  aria-controls={`panel-${slug(tab)}`}
                  tabIndex={active === tab ? 0 : -1}
                  onClick={() => setActive(tab)}
                  onKeyDown={(e) => onTabKey(e, i)}
                  className={`min-h-[44px] flex-1 whitespace-nowrap border-b-2 px-1.5 font-mono text-[9px] uppercase tracking-[0.08em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent sm:flex-none sm:px-3 sm:tracking-[0.14em] ${
                    active === tab
                      ? "border-accent text-night-text"
                      : "border-transparent text-night-muted hover:text-night-text"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div
              role="tabpanel"
              id={`panel-${slug(active)}`}
              aria-labelledby={`tab-${slug(active)}`}
              tabIndex={0}
              className="focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
            >
              {active === "Overview" && (
                <div className="grid lg:grid-cols-[260px_1fr]">
                  {/* case list */}
                  <aside className="border-b border-night-line lg:border-b-0 lg:border-r">
                    <div className="flex items-center justify-between border-b border-night-line px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-night-muted">
                      <span>cases / 04</span>
                      <span>age</span>
                    </div>
                    <ul>
                      {consoleCases.map((c, i) => (
                        <li key={c.id}>
                          <button
                            type="button"
                            aria-current={selectedCase === i ? "true" : undefined}
                            onClick={() => setSelectedCase(i)}
                            className={`w-full border-b border-night-line px-4 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
                              selectedCase === i
                                ? "border-l-2 border-l-accent bg-[#1B1A16]"
                                : "border-l-2 border-l-transparent hover:bg-night"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 font-mono text-[9px] text-night-muted">
                              <span>{c.id}</span>
                              <span>{c.age}</span>
                            </div>
                            <div className="mt-1 truncate font-mono text-[11px] text-night-text">
                              {c.name}
                            </div>
                            <div className="mt-2">
                              <Tag tone={c.tone} dot onDark>
                                {c.status}
                              </Tag>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </aside>

                  {/* graph + log */}
                  <div className="min-w-0">
                    <div className="flex items-center justify-between border-b border-night-line px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-night-muted">
                      <span>{consoleCases[selectedCase].id} // graph</span>
                      <span className="hidden sm:inline">6 nodes · 6 edges</span>
                    </div>
                    <div className="overflow-x-auto p-4">
                      <ConsoleGraph />
                    </div>
                    <div className="overflow-x-auto border-t border-night-line px-4 py-3">
                      {consoleLog.map((line) => (
                        <div
                          key={line.t}
                          className="flex items-baseline gap-3 whitespace-nowrap font-mono text-[10px] leading-6"
                        >
                          <span className="text-[#7E7A70]">{line.t}</span>
                          <span className="text-accent">{line.src}</span>
                          <span className="text-[#C9C4BA]">{line.msg}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {active === "Cases" && (
                <div>
                  <div className="flex items-center justify-between border-b border-night-line px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-night-muted">
                    <span>cases / 04</span>
                    <span>owner · age</span>
                  </div>
                  <ul>
                    {consoleCases.map((c, i) => (
                      <Row
                        key={c.id}
                        title={c.name}
                        note={`${c.id} · ${caseOwners[i]}`}
                        meta={`${c.age} open · last action by agent`}
                        state={c.status}
                        tone={c.tone}
                      />
                    ))}
                  </ul>
                </div>
              )}

              {active === "Entities" && (
                <div>
                  <div className="flex items-center justify-between border-b border-night-line px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-night-muted">
                    <span>protected entities / 04</span>
                    <span>coverage</span>
                  </div>
                  <ul>
                    {entities.map((e) => (
                      <Row
                        key={e.name}
                        title={e.name}
                        note={e.note}
                        meta={e.meta}
                        state={e.state}
                        tone={e.tone}
                      />
                    ))}
                  </ul>
                </div>
              )}

              {active === "Fleet" && (
                <div>
                  <div className="flex items-center justify-between border-b border-night-line px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-night-muted">
                    <span>agent fleet / 04</span>
                    <span>region: global</span>
                  </div>
                  <ul>
                    {fleet.map((f) => (
                      <Row
                        key={f.name}
                        title={f.name}
                        note={f.note}
                        meta={f.meta}
                        state={f.state}
                        tone={f.tone}
                      />
                    ))}
                  </ul>
                </div>
              )}

              {active === "Reports" && (
                <div>
                  <div className="flex items-center justify-between border-b border-night-line px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em] text-night-muted">
                    <span>reports / 03</span>
                    <span>signed off</span>
                  </div>
                  <ul>
                    {reports.map((r) => (
                      <Row
                        key={r.name}
                        title={r.name}
                        note={r.note}
                        meta={r.meta}
                        state={r.state}
                        tone={r.tone}
                      />
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* status bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-night-line px-4 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-night-muted">
              <span>fleet: 4 agents active</span>
              <span className="hidden sm:inline">region: global</span>
              <span>latency 42ms</span>
            </div>
          </div>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-night-muted">
            <span>Demo data. The real console runs on your entity graph.</span>
            <a
              href="#casefile"
              className="transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Read one case end to end
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Console;
