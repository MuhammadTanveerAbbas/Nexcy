import { ArrowUpRight, Check } from "lucide-react";
import styles from "../style";
import { SectionHead } from "./Button";

const models = [
  {
    id: "monitor",
    name: "Monitor",
    best: "lean security teams",
    items: [
      "Continuous watchlist across 180+ surfaces",
      "Deduplicated alerts with severity",
      "Monthly exposure report",
    ],
  },
  {
    id: "respond",
    name: "Respond",
    best: "teams without a response bench",
    items: [
      "Everything in Monitor",
      "A named owner on every case",
      "Takedowns filed, tracked and confirmed",
    ],
  },
  {
    id: "embedded",
    name: "Embedded",
    best: "regulated and high-profile names",
    items: [
      "Everything in Respond",
      "A dedicated analyst pod",
      "Custom playbooks and quarterly tabletop",
    ],
  },
];

const Engagements = () => (
  <section id="engagements" className={`${styles.section} ${styles.sectionPad}`}>
    <div className={styles.container}>
      <SectionHead label="how_we_work" index="12" aside="Engagement models" />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <h2 className={styles.h2}>Three ways to put the fleet to work.</h2>
        <p className={styles.body}>
          Start where the pain is. Most teams begin with monitoring and add
          response once the first cases prove the graph.
        </p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {models.map((model, i) => (
          <article
            key={model.id}
            className="group flex flex-col justify-between gap-8 rounded-panel border border-line bg-canvas p-6 transition-colors hover:bg-panel focus-within:bg-panel sm:p-7"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-[10px] text-accent-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
                  / {model.id}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em] text-ink">
                {model.name}
              </h3>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
                best for {model.best}
              </p>

              <ul className="mt-6 space-y-3">
                {model.items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <Check
                      aria-hidden="true"
                      strokeWidth={2}
                      className="mt-[3px] h-3.5 w-3.5 shrink-0 text-accent-ink"
                    />
                    <span className="text-[13px] leading-relaxed text-muted">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#demo"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors group-hover:text-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Scope this model
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </article>
        ))}
      </div>

      <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.12em] text-faint">
        Pricing is scoped per entity and surface count, agreed before work starts.
      </p>
    </div>
  </section>
);

export default Engagements;
