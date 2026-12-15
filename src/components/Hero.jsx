import styles from "../style";
import Button, { ArrowDownRight } from "./Button";

const Hero = () => (
  <section
    aria-label="Intro"
    className="relative overflow-hidden border-b border-line bg-canvas"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden bg-cover bg-right bg-no-repeat sm:block"
      style={{ backgroundImage: "url('/Hero-BG.jpeg')" }}
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-canvas/70"
    />

    <div className={`${styles.container} relative`}>
      <div className="py-16 sm:py-20 lg:py-28">
        <div className="max-w-2xl">
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
            <ArrowDownRight className="h-7 w-7 self-start text-accent" />
            <h1 className="mt-8 max-w-[13ch] font-display text-[clamp(2.7rem,6vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.04em] text-ink">
              Protect the names that carry trust.
            </h1>
            <p className="mt-6 max-w-lg text-[17px] leading-[1.6] text-ink">
              Agentic protection for brands, executives, locations and products.
              One fleet finds impersonation across the open web and the dark web,
              attributes the operator, and closes the case.
            </p>

            <div className="mt-9 inline-grid gap-3 sm:flex sm:flex-wrap sm:items-center">
              <Button
                as="a"
                href="#demo"
                justify="between"
                className="w-full sm:w-auto"
              >
                Book a demo
              </Button>
              <Button
                as="a"
                href="#platform"
                variant="outline"
                justify="between"
                className="w-full sm:w-auto"
              >
                See the platform
              </Button>
            </div>

            <p className="mt-10 font-mono text-[9px] uppercase tracking-[0.16em] text-ink">
              detect <span className="text-accent-ink">/</span> attribute{" "}
              <span className="text-accent-ink">/</span> dismantle{" "}
              <span className="text-accent-ink">/</span> confirm
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
