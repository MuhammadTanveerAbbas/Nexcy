import styles from "../style";
import { SectionHead } from "./Button";

const rows = [
  {
    dimension: "Detection",
    legacy: "Weekly scans and a full inbox",
    nexcy: "Continuous sweep, deduplicated",
  },
  {
    dimension: "Ownership",
    legacy: "A queue and a ticket number",
    nexcy: "One named owner per case",
  },
  {
    dimension: "Action",
    legacy: "A takedown email, then hope",
    nexcy: "Filed, tracked and verified",
  },
  {
    dimension: "Evidence",
    legacy: "Screenshots in a shared folder",
    nexcy: "A signed case file",
  },
  {
    dimension: "Learning",
    legacy: "A quarterly slide",
    nexcy: "Every case trains the fleet",
  },
];

const Compare = () => (
  <section id="compare" className={`${styles.section} ${styles.sectionPad}`}>
    <div className={styles.container}>
      <SectionHead label="the_difference" index="10" aside="Old playbook vs this" />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <h2 className={styles.h2}>Dashboards told you. This closes the case.</h2>
        <p className={styles.body}>
          Most tools stop at a signal. The difference is what happens between the
          alert and the confirmation, and who owns it.
        </p>
      </div>

      <div className="mt-12 overflow-hidden rounded-panel border border-line">
        <div
          aria-hidden="true"
          className="hidden grid-cols-[0.65fr_1fr_1fr] border-b border-line bg-panel font-mono text-[9px] uppercase tracking-[0.14em] text-faint lg:grid"
        >
          <span className="px-5 py-3">Dimension</span>
          <span className="border-l border-line px-5 py-3">Legacy stack</span>
          <span className="border-l border-line px-5 py-3 text-accent-ink">
            Nexcy
          </span>
        </div>

        <ul>
          {rows.map((row) => (
            <li
              key={row.dimension}
              className="border-b border-line last:border-b-0 lg:grid lg:grid-cols-[0.65fr_1fr_1fr]"
            >
              <div className="bg-panel px-4 py-2.5 lg:bg-transparent lg:px-5 lg:py-4">
                <h3 className="font-display text-[13px] font-medium text-ink lg:text-[14px]">
                  {row.dimension}
                </h3>
              </div>

              <div className="grid grid-cols-2 lg:contents">
                <div className="border-r border-line px-4 py-3.5 lg:border-l lg:border-r-0 lg:px-5 lg:py-4">
                  <span className="mb-1 block font-mono text-[9px] uppercase tracking-[0.1em] text-faint lg:hidden">
                    legacy
                  </span>
                  <span className="block text-[12px] leading-relaxed text-muted lg:text-[13px]">
                    {row.legacy}
                  </span>
                </div>

                <div className="bg-canvas px-4 py-3.5 lg:border-l lg:border-line lg:px-5 lg:py-4">
                  <span className="mb-1 block font-mono text-[9px] uppercase tracking-[0.1em] text-accent-ink lg:hidden">
                    Nexcy
                  </span>
                  <span className="flex gap-2 text-[12px] leading-relaxed text-ink lg:text-[13px]">
                    <span
                      aria-hidden="true"
                      className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-accent-ink"
                    />
                    {row.nexcy}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
        A description of the approach, not a scoreboard.
      </p>
    </div>
  </section>
);

export default Compare;
