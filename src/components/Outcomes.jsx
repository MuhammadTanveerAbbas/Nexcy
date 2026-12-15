import styles from "../style";
import { outcomes } from "../constants";
import { SectionHead } from "./Button";

const Outcomes = () => (
  <section id="outcomes" className={`${styles.section} ${styles.sectionPad}`}>
    <div className={styles.container}>
      <SectionHead label="proven_outcomes" index="06" aside="What it adds up to" />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <h2 className={styles.h2}>Outcomes you can audit.</h2>
        <p className={styles.body}>
          No dashboards that stop at a chart. Every number below traces back to a
          case file, an agent action and a confirmation from the platform that
          removed the threat.
        </p>
      </div>

      <div className="mt-12 grid border-y border-line sm:grid-cols-2 lg:grid-cols-4">
        {outcomes.map((outcome, i) => (
          <div
            key={outcome.id}
            className={`group flex flex-col gap-4 border-b border-line py-8 sm:px-6 lg:border-b-0 lg:border-l lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0 ${
              i === 0 ? "sm:pl-0" : ""
            }`}
          >
            <span className="font-mono text-[9px] text-faint transition-colors group-hover:text-accent-ink">
              /0{i + 1}
            </span>
            <span className="font-display text-[clamp(2.2rem,3.6vw,3rem)] font-medium leading-none tracking-[-0.04em] text-ink">
              {outcome.value}
            </span>
            <span className="max-w-[26ch] text-[13px] leading-relaxed text-muted">
              {outcome.label}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
        Illustrative template figures. Swap in your own measured results before launch.
      </p>

      <div className="mt-10 grid gap-8 rounded-panel border border-line bg-panel p-5 sm:p-7 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:p-8">
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
              sample case file
            </span>
            <span className="flex items-center gap-1.5 rounded-xs border border-line bg-canvas px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ink">
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent-ink" />
              closed
            </span>
          </div>
          <p className="mt-4 font-display text-2xl font-medium leading-tight tracking-[-0.02em] text-ink">
            case_1042 · northwind-login.top
          </p>
          <p className="mt-3 max-w-md text-[13px] leading-relaxed text-muted">
            One ad, one storefront, one kit. The graph connected them to a single
            operator, and every artifact came down in the same pass.
          </p>
          <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.12em] text-faint">
            owner: m. okafor · 6 nodes · 6 edges
          </p>
        </div>

        <ol className="relative space-y-0">
          <span
            aria-hidden="true"
            className="absolute bottom-3 left-[3px] top-3 w-px bg-line"
          />
          {[
            ["03:02", "Detected", "signal matched to a known kit"],
            ["03:14", "Contained", "storefront removed, host notified"],
            ["03:21", "Filed", "registrar and ad network"],
            ["04:18", "Confirmed", "removal checked on four surfaces"],
          ].map(([time, step, note], i) => (
            <li key={step} className="relative grid grid-cols-[auto_1fr] gap-4 pb-5 last:pb-0">
              <span className="relative z-10 mt-1.5 flex h-[7px] w-[7px] items-center justify-center">
                <span
                  aria-hidden="true"
                  className={`block h-[7px] w-[7px] rounded-full border ${
                    i === 3 ? "border-accent-ink bg-accent-ink" : "border-ink bg-panel"
                  }`}
                />
              </span>
              <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-4">
                <span className="font-display text-[14px] font-medium text-ink">
                  {step}
                </span>
                <span className="font-mono text-[9px] text-faint">{time}</span>
                <span className="col-span-2 mt-0.5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-muted">
                  {note}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
        Sample case shown. Your console carries your own receipts.
      </p>
    </div>
  </section>
);

export default Outcomes;
