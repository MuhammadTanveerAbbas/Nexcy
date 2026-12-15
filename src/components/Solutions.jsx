import styles from "../style";
import { solutions } from "../constants";
import { ArrowUpRight, SectionHead, SurfaceIcon } from "./Button";

const Solutions = () => (
  <section id="solutions" className={`${styles.section} ${styles.sectionPad}`}>
    <div className={styles.container}>
      <SectionHead label="solutions" index="04" aside="Four fronts" />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <h2 className={styles.h2}>Protection for everything that carries your name.</h2>
        <p className={styles.body}>
          Same fleet, different threat model. Each front gets its own playbook,
          its own evidence standard and the same graph underneath.
        </p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:gap-5">
        {solutions.map((solution, i) => (
          <a
            key={solution.id}
            href="#demo"
            className="group flex flex-col justify-between gap-10 rounded-panel border border-line bg-canvas p-6 transition-colors hover:bg-panel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <SurfaceIcon name={solution.icon} className="h-7 w-7 text-accent-ink" />
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
                  /0{i + 1}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="grid h-8 w-8 place-items-center rounded-full border border-line text-ink transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-canvas"
              >
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>

            <div>
              <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-ink">
                {solution.title}
              </h3>
              <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted">
                {solution.body}
              </p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {solution.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-xs border border-line px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <span className="mt-7 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
                Learn more
                <ArrowUpRight className="h-3 w-3 text-accent-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </a>
        ))}
      </div>

      <a
        href="#narrative"
        className="group/link mt-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        The fifth front: narrative intelligence
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
      </a>
    </div>
  </section>
);

export default Solutions;
