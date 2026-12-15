import styles from "../style";
import { problemStats } from "../constants";
import { ArrowDownRight, SectionHead } from "./Button";

const Problem = () => (
  <section id="problem" className={`${styles.section} ${styles.sectionPad}`}>
    <div className={styles.container}>
      <SectionHead label="the_problem" index="01" aside="Why now" />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <h2 className={styles.h2}>
          Faking trust used to take a team. Now it takes a prompt.
        </h2>
        <p className={styles.body}>
          Impersonation kits are sold with dashboards and support. Infrastructure
          is rented by the hour. Defense has to run at the same speed as the
          attack, or it is just paperwork.
        </p>
      </div>

      <div className="mt-12 grid border-t border-line sm:grid-cols-3">
        {problemStats.map((stat) => (
          <div
            key={stat.id}
            className="border-b border-line py-9 sm:border-b-0 sm:border-r sm:px-8 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0"
          >
            <div className="font-display text-[clamp(2.8rem,6vw,4.6rem)] font-medium leading-none tracking-[-0.045em] text-ink">
              {stat.value}
            </div>
            <p className="mt-4 max-w-[26ch] text-[13px] leading-relaxed text-muted">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
        Figures are illustrative for this template. Replace them with your own research.
      </p>

      <div className="mt-10 overflow-hidden rounded-panel border border-line bg-panel">
        <div className="flex flex-col items-start gap-1.5 border-b border-line px-4 py-3 font-mono text-[9px] uppercase tracking-[0.16em] text-muted sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <span>anatomy of an impersonation kit</span>
          <span className="flex items-center gap-1.5 text-accent-ink">
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent-ink" />
            common pattern
          </span>
        </div>
        <ol className="grid divide-y divide-line sm:grid-cols-4 sm:divide-y-0 sm:divide-x">
          {[
            ["01", "Clone", "login, app shell, brand fonts"],
            ["02", "Reach", "paid ads, lookalike domains"],
            ["03", "Operate", "hosting by the hour, OTP relay"],
            ["04", "Support", "chat desk, refund script"],
          ].map(([step, name, note]) => (
            <li key={step} className="px-4 py-5">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[10px] text-accent-ink">{step}</span>
                <span className="font-display text-[15px] font-medium tracking-[-0.01em] text-ink">
                  {name}
                </span>
              </div>
              <p className="mt-2 pl-[1.6rem] font-mono text-[9px] uppercase leading-relaxed tracking-[0.08em] text-muted">
                {note}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-10 flex flex-col gap-6 border-y border-line py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-5">
          <span
            aria-hidden="true"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-accent-ink"
          >
            <ArrowDownRight className="h-4 w-4" />
          </span>
          <p className="max-w-2xl font-display text-xl font-medium leading-snug tracking-[-0.015em] text-ink sm:text-2xl">
            The perimeter moved. Your brand is the new front door.
          </p>
        </div>
        <div className="flex shrink-0 gap-2 font-mono text-[9px] uppercase tracking-[0.12em]">
          <span className="rounded-xs border border-line px-2 py-1 text-muted">
            internal
          </span>
          <span className="rounded-xs border border-accent/60 px-2 py-1 text-accent-ink">
            external
          </span>
        </div>
      </div>
    </div>
  </section>
);

export default Problem;
