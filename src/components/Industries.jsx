import {
  Building2,
  Clapperboard,
  Coins,
  HeartHandshake,
  HeartPulse,
  Landmark,
  ShoppingBag,
  Trophy,
} from "lucide-react";
import styles from "../style";
import { industries } from "../constants";
import { ArrowUpRight, SectionHead } from "./Button";

const industryIcons = {
  financial: Building2,
  government: Landmark,
  consumer: ShoppingBag,
  media: Clapperboard,
  crypto: Coins,
  health: HeartPulse,
  sports: Trophy,
  nonprofit: HeartHandshake,
};

const Industries = () => (
  <section id="industries" className={`${styles.section} ${styles.sectionPad}`}>
    <div className={styles.container}>
      <SectionHead label="who_it_is_for" index="11" aside="Threat models" />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <h2 className={styles.h2}>Built for the most impersonated industries.</h2>
        <p className={styles.body}>
          If people trust your name before they meet you, someone will try to
          borrow it. The fleet is tuned to what each sector actually gets hit by.
        </p>
      </div>

      <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((industry, i) => {
          const Icon = industryIcons[industry.icon] || Building2;
          return (
            <li key={industry.id}>
              <a
                href="#demo"
                className="group flex h-full flex-col justify-between gap-8 rounded-panel border border-line bg-canvas p-5 transition-colors hover:border-ink/30 hover:bg-panel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-line text-accent-ink transition-colors group-hover:border-accent/50">
                    <Icon aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
                  </span>
                  <span className="flex items-center gap-2 font-mono text-[9px] text-faint">
                    {String(i + 1).padStart(2, "0")}
                    <ArrowUpRight className="h-3 w-3 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                  </span>
                </div>

                <div>
                  <span className="block font-display text-[16px] font-medium leading-snug tracking-[-0.01em] text-ink">
                    {industry.name}
                  </span>
                  <span className="mt-2 block font-mono text-[9px] uppercase leading-relaxed tracking-[0.08em] text-muted">
                    {industry.threat}
                  </span>
                </div>
              </a>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
          Same fleet. Different threat model.
        </p>
        <a
          href="#demo"
          className={`${styles.linkArrow} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent`}
        >
          Talk to the team
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </a>
      </div>
    </div>
  </section>
);

export default Industries;
