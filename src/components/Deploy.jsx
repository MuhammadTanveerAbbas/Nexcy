import styles from "../style";
import { SectionHead } from "./Button";

const steps = [
  {
    when: "Day 0",
    title: "Scope",
    body: "One intake call. You name the brands, executives, venues and products that carry trust.",
  },
  {
    when: "Day 1",
    title: "Baseline",
    body: "The fleet indexes the surfaces you already know about, and the ones you do not.",
  },
  {
    when: "Day 3",
    title: "Live",
    body: "Alerts start, owners are assigned, and the first cases open with evidence attached.",
  },
  {
    when: "Week 2",
    title: "Review",
    body: "You get an exposure report, tuned thresholds and a standing review cadence.",
  },
];

const guarantees = [
  "read-only by default",
  "no code or agent on your systems",
  "works beside your existing stack",
];

const Deploy = () => (
  <section id="deploy" className={`${styles.section} ${styles.sectionPad}`}>
    <div className={styles.container}>
      <SectionHead label="deployment" index="07" aside="First 30 days" />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <h2 className={styles.h2}>Live in a week. Sharper every week after.</h2>
        <p className={styles.body}>
          There is nothing to install and nothing to migrate. The fleet works
          from the outside, the way an attacker would, and reports back inside.
        </p>
      </div>

      <ol className="mt-12 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="border-b border-line py-7 sm:px-6 sm:first:pl-0 lg:border-b-0 lg:border-l lg:first:border-l-0 lg:last:pr-0"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-accent/50 font-mono text-[9px] text-accent-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
                {step.when}
              </span>
            </div>
            <h3 className="mt-4 font-display text-lg font-medium tracking-[-0.015em] text-ink">
              {step.title}
            </h3>
            <p className="mt-2 max-w-[30ch] text-[13px] leading-relaxed text-muted">
              {step.body}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5">
        {guarantees.map((g) => (
          <span
            key={g}
            className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-muted"
          >
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent-ink" />
            {g}
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default Deploy;
