import styles from "../style";
import { SectionHead } from "./Button";

const faqs = [
  {
    q: "What do you need from us to start?",
    a: "The names you protect and one owner on your side. No access to your infrastructure, code or customer data.",
  },
  {
    q: "Do you actually take content down?",
    a: "We file with hosts, registrars, ad networks and app stores, then check the removal on each surface before a case closes.",
  },
  {
    q: "How fast does a case move?",
    a: "Most signals are triaged in minutes. Filing happens the same day when the evidence holds, and confirmation follows from the platform.",
  },
  {
    q: "Is this only for large brands?",
    a: "It is built for any team whose name carries trust, from a ten-person studio to a listed company with dozens of entities.",
  },
  {
    q: "What happens with false positives?",
    a: "Every match is scored and an analyst confirms it before anything is filed. Your feedback tunes the thresholds each week.",
  },
  {
    q: "Where does the data live?",
    a: "Case files stay in your workspace. Access is read-only by default, and every action is logged against a named user.",
  },
];

const Faq = () => (
  <section id="faq" className={`${styles.section} ${styles.sectionPad}`}>
    <div className={styles.container}>
      <SectionHead label="questions" index="15" aside="Before you ask" />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <h2 className={styles.h2}>The questions that come up first.</h2>
        <p className={styles.body}>
          If your question is not here, the first call is the place to ask it.
          Nothing on this page is a substitute for a scoped answer.
        </p>
      </div>

      <dl className="mt-12 grid gap-x-12 sm:grid-cols-2">
        {faqs.map((item) => (
          <div key={item.q} className="border-t border-line py-7">
            <dt className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent-ink" />
              <span className="font-display text-[17px] font-medium leading-snug tracking-[-0.01em] text-ink">
                {item.q}
              </span>
            </dt>
            <dd className="mt-2 pl-[1rem] text-[13px] leading-relaxed text-muted">
              {item.a}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
          Still asking? Bring it to the call.
        </p>
        <a
          href="#demo"
          className={`${styles.linkArrow} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent`}
        >
          Book a demo
          <span aria-hidden="true">/</span>
        </a>
      </div>
    </div>
  </section>
);

export default Faq;
