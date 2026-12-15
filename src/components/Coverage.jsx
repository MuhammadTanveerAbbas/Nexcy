import styles from "../style";
import { coverageGroups } from "../constants";
import { SectionHead } from "./Button";

const Coverage = () => (
  <section id="coverage" className={`${styles.section} ${styles.sectionPad}`}>
    <div className={styles.container}>
      <SectionHead label="coverage" index="03" aside="Where we watch" />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <h2 className={styles.h2}>Every place a fake can hide is a place we watch.</h2>
        <p className={styles.body}>
          One watchlist spans the open web and the parts of it that would rather
          stay hidden. The fleet sweeps all of it on a standing schedule, so no
          handoff sits between a surface and your name.
        </p>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {coverageGroups.map((group, i) => (
          <article
            key={group.id}
            className="rounded-panel border border-line bg-canvas p-5 transition-colors hover:bg-panel focus-within:bg-panel sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] text-accent-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="truncate font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
                {group.id}
              </span>
            </div>

            <h3 className="mt-5 font-display text-xl font-medium tracking-[-0.02em] text-ink">
              {group.title}
            </h3>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
              {group.note}
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
              {group.items.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-ink"
                  />
                  <span className="text-[13px] leading-relaxed text-muted">{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
        Coverage is scoped per entity and shown before the first case opens.
      </p>
    </div>
  </section>
);

export default Coverage;
