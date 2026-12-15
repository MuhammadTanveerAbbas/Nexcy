import styles from "../style";
import { casefilePhases, casefileRecord } from "../constants";
import { CropMarks, SectionHead, Tag } from "./Button";

const Casefile = () => (
  <section
    id="casefile"
    className="relative overflow-hidden border-t border-night-line bg-night py-16 text-night-text sm:py-20 lg:py-28"
  >
    <div aria-hidden="true" className="lattice-dark pointer-events-none absolute inset-0 opacity-40" />

    <div className={`${styles.container} relative`}>
      <CropMarks className="text-night-muted" />
      <SectionHead label="casefile" index="09" aside="One case, end to end" onDark />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.025em] text-night-text">
          One signal. The whole operation.
        </h2>
        <p className="max-w-[52ch] text-[16px] leading-[1.65] text-night-muted">
          A domain is the visible tip. The case file connects it to the hosting,
          the kit, the payment trail and the operator, then records what came down
          on every surface.
        </p>
      </div>

      <ol className="mt-12 grid border-t border-night-line sm:grid-cols-2 lg:grid-cols-4">
        {casefilePhases.map((phase, i) => (
          <li
            key={phase.id}
            className="border-b border-night-line py-7 sm:px-6 sm:first:pl-0 lg:border-b-0 lg:border-l lg:first:border-l-0 lg:last:pr-0"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Tag tone={phase.tone} onDark dot>
                {phase.tag}
              </Tag>
            </div>
            <h3 className="mt-5 font-display text-xl font-medium tracking-[-0.02em] text-night-text">
              {phase.title}
            </h3>
            <p className="mt-3 max-w-[34ch] text-[13px] leading-relaxed text-night-muted">
              {phase.body}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-10 rounded-panel border border-night-line bg-night-raised p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-medium tracking-[-0.015em] text-night-text">
            What the record holds
          </h3>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-night-muted">
            case file · illustrative
          </span>
        </div>
        <dl className="mt-6 grid gap-x-10 gap-y-5 border-t border-night-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {casefileRecord.map((row) => (
            <div key={row.label}>
              <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-night-muted">
                {row.label}
              </dt>
              <dd className="mt-2 flex items-center gap-2 text-[13px] text-night-text">
                <span
                  aria-hidden="true"
                  className={`h-1 w-1 shrink-0 rounded-full ${
                    row.tone === "accent"
                      ? "bg-accent"
                      : row.tone === "warn"
                        ? "bg-[#E2B45C]"
                        : "bg-[#8FCB75]"
                  }`}
                />
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default Casefile;
