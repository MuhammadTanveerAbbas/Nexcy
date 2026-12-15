import styles from "../style";
import { metrics } from "../constants";

const Metrics = () => (
  <section aria-label="Platform metrics" className="border-t border-night-line bg-night text-night-text">
    <div className={styles.container}>
      <div className="flex flex-wrap items-center justify-between gap-3 py-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
          / threats closed in hours, not weeks
        </p>
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-night-muted">
          fleet telemetry · illustrative
        </p>
      </div>

      <div className="grid border-t border-night-line sm:grid-cols-3">
        {metrics.map((metric, i) => (
          <div
            key={metric.id}
            className={`border-b border-night-line py-10 sm:border-b-0 ${
              i > 0 ? "sm:border-l sm:border-night-line sm:pl-10" : ""
            } ${i < metrics.length - 1 ? "sm:pr-10" : ""}`}
          >
            <div className="font-display text-[clamp(2.8rem,5.4vw,4.4rem)] font-medium leading-none tracking-[-0.045em] text-accent">
              {metric.value}
            </div>
            <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-night-muted">
              {metric.label}
            </div>
          </div>
        ))}
      </div>
      <div className="h-10 sm:h-14" />
    </div>
  </section>
);

export default Metrics;
