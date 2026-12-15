import styles from "../style";
import { labsTerminal } from "../constants";
import { CropMarks, SectionHead } from "./Button";
import Button from "./Button";

const Labs = () => (
  <section id="labs" className={`${styles.section} ${styles.sectionPad}`}>
    <div className={styles.container}>
      <SectionHead label="nexcy_labs" index="14" aside="Research arm" />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
        <div>
          <h2 className={styles.h2}>
            Where the fleet learns faster than the threats.
          </h2>
          <p className={`mt-5 max-w-lg ${styles.body}`}>
            Nexcy Labs publishes what we learn from the front line: new abuse
            patterns, agent evaluations, and the occasional machine-written field
            report.
          </p>
          <Button as="a" href="#resources" variant="outline" className="mt-8">
            Read the latest notes
          </Button>
        </div>

        <div className="relative overflow-hidden rounded-panel bg-night text-night-text">
          <CropMarks className="text-accent" />
          <div className="flex items-center justify-between border-b border-night-line px-4 py-3 font-mono text-[9px] uppercase tracking-[0.16em] text-night-muted">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
              labs // terminal
            </span>
            <span>nexcy.sh</span>
          </div>
          <div className="px-4 py-5 font-mono text-[10px] leading-7 sm:text-[11px]">
            {labsTerminal.map((line, i) => (
              <p key={i} className={line.prompt ? "text-night-text" : "text-night-muted"}>
                {line.prompt ? (
                  <span className="text-accent">$ </span>
                ) : (
                  <span className="text-[#7E7A70]">&gt; </span>
                )}
                {line.text}
              </p>
            ))}
            <p className="text-night-text">
              <span className="text-accent">$ </span>
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-3.5 w-[6px] translate-y-[2px] animate-blink bg-night-text"
              />
            </p>
          </div>
          <div className="flex items-center justify-between border-t border-night-line px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-night-muted">
            <span>agent eval v14</span>
            <span>status: ready</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Labs;
