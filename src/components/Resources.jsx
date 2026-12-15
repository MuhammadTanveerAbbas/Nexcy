import { useState } from "react";
import styles from "../style";
import { resources } from "../constants";
import { SectionHead } from "./Button";

const Resources = () => {
  const [openId, setOpenId] = useState(resources[0].id);

  return (
    <section id="resources" className={`${styles.section} ${styles.sectionPad}`}>
      <div className={styles.container}>
        <SectionHead label="resources" index="13" aside="From the field" />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <h2 className={styles.h2}>Research and case notes from the field.</h2>
          <p className={styles.body}>
            Written by the people who work the cases. Open a note to read the
            short version here, or take the full text with you.
          </p>
        </div>

        <div className="mt-12 border-t border-line">
          {resources.map((item, i) => {
            const open = openId === item.id;
            return (
              <article key={item.id} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`panel-${item.id}`}
                    onClick={() => setOpenId(open ? null : item.id)}
                    className="group grid w-full grid-cols-[2rem_1fr_auto] items-start gap-4 py-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:grid-cols-[2.5rem_1fr_auto]"
                  >
                    <span className="pt-0.5 font-mono text-[10px] text-faint transition-colors group-hover:text-accent-ink">
                      0{i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-3">
                        <span className="border border-line px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                          {item.tag}
                        </span>
                        <span className="hidden font-mono text-[9px] uppercase tracking-[0.12em] text-faint sm:inline">
                          {item.ref}
                        </span>
                      </span>
                      <span className="mt-2 block font-display text-lg font-semibold tracking-[-0.015em] text-ink transition-colors group-hover:text-accent-ink sm:text-xl">
                        {item.title}
                      </span>
                      <span className="mt-1 block max-w-2xl text-[13px] leading-relaxed text-muted">
                        {item.summary}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 grid h-7 w-7 place-items-center rounded-full border transition-colors ${
                        open
                          ? "border-accent text-accent-ink"
                          : "border-line text-muted"
                      }`}
                    >
                      <span className="relative block h-2.5 w-2.5">
                        <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
                        <span
                          className={`absolute left-1/2 top-0 h-full w-px bg-current transition-transform duration-200 ${
                            open ? "rotate-90" : ""
                          }`}
                        />
                      </span>
                    </span>
                  </button>
                </h3>

                <div
                  id={`panel-${item.id}`}
                  role="region"
                  aria-label={item.title}
                  className={`grid transition-[grid-template-rows] duration-300 ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="max-w-3xl pb-8 pl-[3rem] pr-4 sm:pl-[4rem]">
                      <p className="text-[13px] leading-relaxed text-muted">{item.body}</p>
                      <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
                        Read time 3 min · {item.ref}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Resources;
