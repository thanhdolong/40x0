"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

const FIELD_BASE =
  "rounded-lg border border-line bg-surface px-4 py-3 text-bone outline-none transition-colors placeholder:text-bone-dim/50 focus:border-acid";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrors({});
    setFormError("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (res.ok && json.ok) {
        setStatus("success");
        form.reset();
        return;
      }
      if (json.errors) setErrors(json.errors);
      setFormError(json.error || "Please check the fields and try again.");
      setStatus("error");
    } catch {
      setFormError(
        "Network error — please email aj@40x0training.com directly."
      );
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line bg-surface/30"
    >
      <div className="aurora opacity-50" aria-hidden />
      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-16 px-6 py-28 md:grid-cols-2 md:px-10 md:py-40">
        <div data-reveal>
          <p className="eyebrow mb-6">Starting Your Journey?</p>
          <h2 className="display text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.95] text-bone">
            Ready for an honest conversation?
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-bone-dim">
            Fill out the form and I&apos;ll reach out within 48 hours. No sales
            pitch — just an honest conversation about whether we&apos;re a good
            fit.
          </p>

          <div className="mt-12 space-y-4 text-sm text-bone-dim">
            <p className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-bone">
              ⚡ Response within 48 hours
            </p>
            <p>
              <span className="text-bone">DIAKADI</span>
              <br />
              290 Division St Fl 2, San Francisco, CA 94103
            </p>
            <p>
              <a className="text-bone hover:text-acid" href="mailto:aj@40x0training.com">
                aj@40x0training.com
              </a>
            </p>
          </div>
        </div>

        {status === "success" ? (
          <div
            data-reveal
            className="flex flex-col items-start justify-center gap-4 rounded-3xl border border-acid/40 bg-ink/50 p-10"
            role="status"
            aria-live="polite"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-acid text-2xl text-ink">
              ✓
            </span>
            <h3 className="display text-2xl text-bone">Message sent.</h3>
            <p className="max-w-sm leading-relaxed text-bone-dim">
              Thanks for reaching out — I&apos;ll get back to you within 48
              hours. No sales pitch, just an honest conversation.
            </p>
          </div>
        ) : (
          <form
            data-reveal
            noValidate
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 rounded-3xl border border-line bg-ink/50 p-8 md:p-10"
          >
            {/* Honeypot — hidden from humans, catches bots */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="absolute left-[-9999px] h-0 w-0 opacity-0"
            />

            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-widest text-bone-dim">
                Name
              </span>
              <input
                name="name"
                type="text"
                placeholder="Your name"
                aria-invalid={!!errors.name}
                className={FIELD_BASE}
              />
              {errors.name && (
                <span className="text-xs text-red-400">{errors.name}</span>
              )}
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-widest text-bone-dim">
                Email
              </span>
              <input
                name="email"
                type="email"
                placeholder="you@email.com"
                aria-invalid={!!errors.email}
                className={FIELD_BASE}
              />
              {errors.email && (
                <span className="text-xs text-red-400">{errors.email}</span>
              )}
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-widest text-bone-dim">
                Your goal
              </span>
              <select name="goal" className={FIELD_BASE}>
                <option>In-Person Training</option>
                <option>Online Coaching</option>
                <option>Train on Your Own</option>
                <option>Not sure yet</option>
              </select>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-widest text-bone-dim">
                Message
              </span>
              <textarea
                name="message"
                rows={4}
                placeholder="Tell me where you're at and where you want to go."
                aria-invalid={!!errors.message}
                className={`${FIELD_BASE} resize-none`}
              />
              {errors.message && (
                <span className="text-xs text-red-400">{errors.message}</span>
              )}
            </label>

            {formError && (
              <p className="text-sm text-red-400" role="alert">
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="mt-2 rounded-full bg-acid px-7 py-4 text-base font-medium text-ink transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "submitting" ? "Sending…" : "Send it →"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
