"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { label: "Train", href: "#train" },
  { label: "About", href: "#about" },
  { label: "Planner", href: "#planner" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "border-b border-line bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-10">
        <a
          href="#top"
          className="display text-lg tracking-tight text-bone"
          aria-label="40X0 Training home"
        >
          40<span className="text-acid">X</span>0
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-bone-dim transition-colors hover:text-bone"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="rounded-full bg-acid px-5 py-2 text-sm font-medium text-ink transition-transform hover:scale-105"
            >
              Start the Conversation
            </a>
          </li>
        </ul>

        <button
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span
            className={`h-px w-6 bg-bone transition-transform ${
              open ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-6 bg-bone transition-transform ${
              open ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>
    </header>

    {/* Mobile full-screen overlay — rendered OUTSIDE <header> so the header's
        backdrop-filter doesn't trap this fixed element to the header's box.
        z-50 sits above page content; the header (z-50) keeps the close button tappable. */}
    <div
      className={`fixed inset-0 z-40 flex flex-col justify-center gap-1 bg-ink px-8 transition-opacity duration-300 md:hidden ${
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {LINKS.map((l) => (
        <a
          key={l.href}
          href={l.href}
          onClick={() => setOpen(false)}
          className="display border-b border-line py-5 text-4xl text-bone transition-colors hover:text-acid"
        >
          {l.label}
        </a>
      ))}
      <a
        href="#contact"
        onClick={() => setOpen(false)}
        className="mt-8 rounded-full bg-acid px-6 py-4 text-center text-base font-medium text-ink"
      >
        Start the Conversation
      </a>
    </div>
    </>
  );
}
