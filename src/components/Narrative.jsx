import { ArrowUpRight } from "lucide-react";
import styles from "../style";
import { narrativeOutputs, narrativeStages } from "../constants";
import { SectionHead, Tag } from "./Button";

const Narrative = () => (
  <section id="narrative" className={`${styles.section} ${styles.sectionPad}`}>
    <div className={styles.container}>
      <SectionHead label="narrative_intelligence" index="05" aside="Coordinated stories" />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <h2 className={styles.h2}>A story can do more damage than a fake domain.</h2>
        <p className={styles.body}>
          Narrative intelligence follows a claim from the first post to the places
          that repeat it. We map who seeded it, who carried it and where it came
          back around, then cut the distribution rather than arguing with each copy.
        </p>
      </div>

      <div className="mt-12 grid border-t border-line sm:grid-cols-3">
        {narrativeStages.map((stage, i) => (
          <article
            key={stage.id}
            className="border-b border-line py-7 sm:px-6 sm:first:pl-0 lg:border-b-0"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] text-accent-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Tag tone="muted">{stage.tag}</Tag>
            </div>
            <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em] text-ink">
              {stage.title}
            </h3>
            <p className="mt-3 max-w-[34ch] text-[13px] leading-relaxed text-muted">
              {stage.body}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-10 grid gap-6 rounded-panel border border-line bg-panel p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
        <div>
          <h3 className="font-display text-lg font-medium tracking-[-0.015em] text-ink">
            What comes back in the case file
          </h3>
          <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {narrativeOutputs.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-ink"
                />
                <span className="text-[13px] leading-relaxed text-muted">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <a
          href="#demo"
          className="group/link inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:text-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          Talk through a scenario
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </a>
      </div>
    </div>
  </section>
);

export default Narrative;
