import { useEffect, useState } from "react";
import { brand, navLinks } from "../constants";
import Button from "./Button";
import styles from "../style";

export const Mark = ({ className = "h-5 w-5" }) => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className}>
    <path
      d="M2 6V2h4M14 2h4v4M18 14v4h-4M6 18H2v-4"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <rect x="7" y="7" width="6" height="6" fill="currentColor" />
  </svg>
);

export const Wordmark = ({ className = "" }) => (
  <span className={`inline-flex items-baseline gap-2.5 ${className}`}>
    <Mark className="h-5 w-5 translate-y-[2px] text-accent" />
    <span className="font-display text-[23px] font-semibold leading-none tracking-[-0.035em] text-ink sm:text-[26px]">
      Nexcy
    </span>
  </span>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="lattice sticky top-0 z-50 border-b border-line bg-canvas">
      <div className={styles.container}>
        <nav
          aria-label="Main"
          className="flex h-16 items-center justify-between gap-4 sm:h-[72px] lg:grid lg:grid-cols-[1fr_auto_1fr]"
        >
          <a
            href="#top"
            className="justify-self-start rounded-xs transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            aria-label={`${brand.name}, back to top`}
          >
            <Wordmark />
          </a>

          <ul className="hidden items-center gap-8 lg:flex lg:justify-self-center xl:gap-10">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="text-[15px] tracking-[-0.01em] text-ink transition-colors hover:text-accent-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5 lg:justify-self-end">
            <span className="hidden lg:inline-flex">
              <Button as="a" href="#demo" variant="accent" className="h-10">
                Book a demo
              </Button>
            </span>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span aria-hidden="true" className="flex w-4 flex-col gap-[4px]">
                <span
                  className={`block h-px w-full bg-current transition-transform ${
                    open ? "translate-y-[5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-px w-full bg-current transition-opacity ${
                    open ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block h-px w-full bg-current transition-transform ${
                    open ? "-translate-y-[5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-line bg-canvas animate-slide-top lg:hidden"
        >
          <div className={styles.container}>
            <ul className="divide-y divide-line border-b border-line">
              {navLinks.map((link, i) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 font-display text-xl font-medium tracking-[-0.02em] text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {link.title}
                    <span aria-hidden="true" className="font-mono text-[9px] text-faint">
                      0{i + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="py-4">
              <Button
                as="a"
                href="#demo"
                variant="accent"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Book a demo
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
