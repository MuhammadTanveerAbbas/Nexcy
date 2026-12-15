import { useRef, useState } from "react";
import styles from "../style";
import { brand, footerColumns, legal, socials } from "../constants";
import { Mark } from "./Navbar";
import { ArrowUpRight } from "./Button";

const Footer = () => {
  const dialogRef = useRef(null);
  const [doc, setDoc] = useState("terms");

  const openLegal = (key) => {
    setDoc(key);
    dialogRef.current?.showModal();
  };

  const closeLegal = () => dialogRef.current?.close();

  return (
    <footer className="border-t border-line bg-canvas">
      <div className={styles.container}>
        <div className="flex flex-col gap-8 pb-10 pt-14 sm:flex-row sm:items-end sm:justify-between sm:gap-12 lg:pt-20">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-4 rounded-xs transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <Mark className="h-9 w-9 text-accent" />
              <span className="font-display text-4xl font-semibold leading-none tracking-[-0.045em] text-ink sm:text-6xl">
                Nexcy
              </span>
            </a>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-muted">
              {brand.tagline} Agentic digital risk protection for brand,
              executives, locations and products.
            </p>
          </div>
          <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-faint sm:text-right">
            {brand.line}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 border-t border-line py-10 sm:grid-cols-4 sm:gap-8 lg:py-12">
          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-0.5">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-[40px] items-center rounded-xs text-[13px] text-muted transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <nav aria-label="Legal">
            <h2 className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
              Legal
            </h2>
            <ul className="mt-4 space-y-0.5">
              <li>
                <button
                  type="button"
                  onClick={() => openLegal("terms")}
                  className="inline-flex min-h-[40px] items-center rounded-xs text-[13px] text-muted transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openLegal("privacy")}
                  className="inline-flex min-h-[40px] items-center rounded-xs text-[13px] text-muted transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-4 font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ok" />
            status: watching
          </span>
          <span className="hidden md:inline">
            digital_threat_landscape &gt; nexcy_agent
          </span>
          <span className="flex items-center gap-4">
            {socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1 rounded-xs transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {social.label}
                <ArrowUpRight className="h-2.5 w-2.5" />
              </a>
            ))}
          </span>
        </div>

        <p className="pb-6 text-[9px] uppercase leading-relaxed tracking-[0.14em] text-faint font-mono">
          Numbers, marks and outcomes on this page are illustrative.
        </p>
      </div>

      <div className="bg-accent text-ink">
        <div
          className={`${styles.container} flex flex-col gap-1.5 py-3 font-mono text-[9px] font-medium uppercase tracking-[0.14em] sm:flex-row sm:items-center sm:justify-between`}
        >
          <span>{brand.line}</span>
          <span className="flex flex-wrap items-center gap-x-3 sm:justify-end">
            <span>Copyright © 2026 Nexcy. All rights reserved.</span>
            <a
              href="https://tanveer-v2-portfolio.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[24px] items-center rounded-xs underline-offset-2 transition-opacity hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              Made by Tanveer
            </a>
          </span>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="legal-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLegal();
        }}
        className="m-auto w-[min(560px,calc(100vw-2rem))] rounded-panel border border-line bg-canvas p-0 text-ink"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
          <h2
            id="legal-title"
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
          >
            {legal[doc].title}
          </h2>
          <button
            type="button"
            onClick={closeLegal}
            aria-label="Close dialog"
            className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ink/60 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" aria-hidden="true">
              <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
        </div>
        <div className="px-5 py-6">
          <p className="text-[13px] leading-relaxed text-muted">{legal[doc].body}</p>
          <button
            type="button"
            onClick={closeLegal}
            className="mt-6 inline-flex h-9 items-center gap-2 rounded-full border border-line px-4 font-mono text-[10px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Close
          </button>
        </div>
      </dialog>
    </footer>
  );
};

export default Footer;
