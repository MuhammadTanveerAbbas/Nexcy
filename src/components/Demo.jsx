import { useState } from "react";
import styles from "../style";
import { demoPoints } from "../constants";
import Button, { SectionHead } from "./Button";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "h-12 w-full rounded-lg border border-line bg-canvas px-3.5 text-base text-ink placeholder:text-faint transition-colors focus:border-accent focus:outline-hidden focus:ring-1 focus:ring-accent aria-[invalid=true]:border-danger";

const Demo = () => {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | submitting | success

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!values.firstName.trim()) next.firstName = "Enter your first name.";
    if (!values.lastName.trim()) next.lastName = "Enter your last name.";
    if (!values.email.trim()) next.email = "Enter your work email.";
    else if (!emailRe.test(values.email)) next.email = "That email does not look complete.";
    return next;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    const firstError = Object.keys(next)[0];
    if (firstError) {
      document.getElementById(`field-${firstError}`)?.focus();
      return;
    }
    setState("submitting");
    // Demo only: no request leaves the browser. Connect your endpoint here.
    window.setTimeout(() => setState("success"), 700);
  };

  const reset = () => {
    setValues({ firstName: "", lastName: "", email: "", message: "" });
    setErrors({});
    setState("idle");
  };

  return (
    <section id="demo" className={`${styles.section} ${styles.sectionPad}`}>
      <div className={styles.container}>
        <SectionHead label="book_a_demo" index="16" aside="One call" />

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <h2 className={styles.h2}>Put the fleet on your side.</h2>
            <p className={`mt-5 max-w-md ${styles.body}`}>
              Tell us who you protect. We will map your exposure in the first call
              and show you what the fleet would find in the first hour.
            </p>

            <ul className="mt-10 divide-y divide-line border-y border-line">
              {demoPoints.map((point, i) => (
                <li key={point.id} className="flex gap-4 py-5">
                  <span className="font-mono text-[10px] leading-6 text-accent-ink">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-[15px] font-medium text-ink">
                      {point.title}
                    </h3>
                    <p className="mt-1 max-w-sm text-[13px] leading-relaxed text-muted">
                      {point.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
              No analyst queue <span className="text-accent-ink">/</span> one call{" "}
              <span className="text-accent-ink">/</span> a mapped exposure report
            </p>
          </div>

          <div aria-live="polite">
            {state === "success" ? (
              <div className="rounded-panel border border-line bg-panel p-6 sm:p-8">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent-ink">
                  request logged
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.02em] text-ink">
                  Thanks, {values.firstName || "there"}.
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">
                  This template form validates and confirms in the browser.
                  Nothing was sent. Connect a form endpoint in{" "}
                  <code className="text-ink">src/components/Demo.jsx</code> to
                  deliver it for real.
                </p>
                <Button variant="outline" className="mt-6" onClick={reset}>
                  Send another
                </Button>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={onSubmit}
                className="rounded-panel border border-line bg-panel p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-3 border-b border-line pb-4 font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
                  <span>demo_request // form</span>
                  <span>~1 min</span>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="field-firstName"
                      className="mb-2 block font-mono text-[9px] uppercase tracking-[0.12em] text-muted"
                    >
                      First name <span className="text-accent-ink">*</span>
                    </label>
                    <input
                      id="field-firstName"
                      name="firstName"
                      type="text"
                      autoComplete="given-name"
                      placeholder="Jordan"
                      value={values.firstName}
                      onChange={onChange}
                      aria-invalid={Boolean(errors.firstName)}
                      aria-describedby={errors.firstName ? "error-firstName" : undefined}
                      className={inputClass}
                    />
                    {errors.firstName && (
                      <p id="error-firstName" className="mt-1.5 text-[11px] text-danger">
                        {errors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="field-lastName"
                      className="mb-2 block font-mono text-[9px] uppercase tracking-[0.12em] text-muted"
                    >
                      Last name <span className="text-accent-ink">*</span>
                    </label>
                    <input
                      id="field-lastName"
                      name="lastName"
                      type="text"
                      autoComplete="family-name"
                      placeholder="Lee"
                      value={values.lastName}
                      onChange={onChange}
                      aria-invalid={Boolean(errors.lastName)}
                      aria-describedby={errors.lastName ? "error-lastName" : undefined}
                      className={inputClass}
                    />
                    {errors.lastName && (
                      <p id="error-lastName" className="mt-1.5 text-[11px] text-danger">
                        {errors.lastName}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="field-email"
                    className="mb-2 block font-mono text-[9px] uppercase tracking-[0.12em] text-muted"
                  >
                    Work email <span className="text-accent-ink">*</span>
                  </label>
                  <input
                    id="field-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="jordan@company.com"
                    value={values.email}
                    onChange={onChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "error-email" : undefined}
                    className={inputClass}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-[11px] text-danger">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="field-message"
                    className="mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-muted"
                  >
                    <span>What are you protecting?</span>
                    <span className="text-faint">Optional</span>
                  </label>
                  <textarea
                    id="field-message"
                    name="message"
                    rows="3"
                    placeholder="Brand, executives, a venue, a product..."
                    value={values.message}
                    onChange={onChange}
                    className={`${inputClass} h-auto py-3`}
                  />
                </div>

                <Button
                  type="submit"
                  disabled={state === "submitting"}
                  className="mt-6 w-full"
                >
                  {state === "submitting" ? "Sending" : "Request demo"}
                </Button>

                <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.12em] text-faint">
                  Demo form · nothing is sent from this template
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Demo;
