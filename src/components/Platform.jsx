import React from "react";
import { Network, Radar, Zap } from "lucide-react";
import styles from "../style";
import { platformFeatures, protectionTiles } from "../constants";
import {
  ArrowUpRight,
  Rings,
  SectionHead,
  SurfaceIcon,
} from "./Button";

const featureIcons = [Radar, Network, Zap];

const Platform = () => (
  <section
    id="platform"
    className="relative overflow-hidden border-t border-night-line bg-night py-16 text-night-text sm:py-20 lg:py-28"
  >
    <div aria-hidden="true" className="lattice-dark pointer-events-none absolute inset-0 opacity-50" />
    <Rings className="-right-[280px] top-1/2 h-[1000px] w-[1000px] -translate-y-1/2 text-night-line" />

    <div className={`${styles.container} relative`}>
      <SectionHead label="the_platform" index="02" aside="How it works" onDark />

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
        <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.025em] text-night-text">
          One graph of everything that speaks for you.
        </h2>
        <p className="text-[16px] leading-[1.65] text-night-muted">
          Your name lives on thousands of pages you did not write. Nexcy pulls
          them into one entity graph, so a single signal can explain a whole
          campaign.
        </p>
      </div>

      <figure className="relative mt-12 overflow-hidden rounded-panel">
        <img
          src="/Platform.png"
          alt="Nexcy platform linking brand, executive, location and product surfaces to one operator cluster"
          width="1251"
          height="749"
          loading="lazy"
          className="block h-auto w-full"
        />
      </figure>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <a
          href="#console"
          className="group/link inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-night-text transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          Discover the platform
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </a>
        <a
          href="#coverage"
          className="group/link inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-night-muted transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          See where we watch
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
        </a>
      </div>

      <div className="mt-16 grid gap-8 border-t border-night-line pt-10 sm:grid-cols-3 sm:gap-10">
        {platformFeatures.map((f, i) => (
          <div key={f.id}>
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-night-line text-accent">
                {React.createElement(featureIcons[i], {
                  className: "h-4 w-4",
                  strokeWidth: 1.5,
                  "aria-hidden": "true",
                })}
              </span>
              <span className="font-mono text-[10px] text-accent">0{i + 1}</span>
              <h3 className="font-display text-lg font-medium tracking-[-0.01em] text-night-text">
                {f.title}
              </h3>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-night-muted">
              {f.body}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-14">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-night-muted">
          Protection solutions
        </p>
        <div className="mt-4 grid gap-px overflow-hidden rounded-panel border border-night-line bg-night-line sm:grid-cols-2 lg:grid-cols-4">
          {protectionTiles.map((tile) => (
            <a
              key={tile.id}
              href="#solutions"
              className="group flex flex-col gap-8 bg-night p-5 transition-colors hover:bg-night-raised focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
            >
              <div className="flex items-start justify-between">
                <SurfaceIcon name={tile.icon} className="h-6 w-6 text-accent" />
                <ArrowUpRight className="h-3.5 w-3.5 text-night-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-night-text" />
              </div>
              <div>
                <div className="font-display text-base font-medium text-night-text">
                  {tile.title}
                </div>
                <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-night-muted">
                  {tile.note}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Platform;
