import Image from "next/image";

const CREDS = [
  { src: "/images/credentials/sfu.webp", label: "San Francisco State University" },
  { src: "/images/credentials/acsm.webp", label: "ACSM" },
  { src: "/images/credentials/kilo.webp", label: "KILO Strength Society" },
  { src: "/images/credentials/silver-sneakers.webp", label: "Silver Sneakers" },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden border-y border-line bg-surface/30">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-stretch md:grid-cols-2">
        {/* Photo column — real headshot, ink-graded per brand §5 */}
        <div className="relative min-h-[460px] overflow-hidden md:min-h-[680px]">
          <Image
            data-parallax
            src="/images/aj-headshot.webp"
            alt="A.J. Harper at DIAKADI, San Francisco"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="scale-110 object-cover object-top"
          />
          {/* ink grade so it melts into the page + caption stays legible */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink/30" />
          <div className="absolute bottom-8 left-8 z-10">
            <p className="eyebrow">A.J. Harper</p>
            <p className="mt-1 text-sm text-bone-dim">
              M.S. Kinesiology, SFSU · KILO Strength Society
            </p>
          </div>
        </div>

        {/* Copy column */}
        <div className="flex flex-col justify-center px-6 py-20 md:px-16 md:py-28">
          <p data-reveal className="eyebrow mb-8">
            The Story
          </p>
          <p
            data-reveal
            className="display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-tight text-bone"
          >
            “I went from 265 to 175 pounds — 90 pounds gone through learning,
            failing, and figuring out what actually works.”
          </p>
          <p data-reveal className="mt-8 max-w-prose leading-relaxed text-bone-dim">
            That experience taught A.J. the principle behind everything at 40X0:
            what works for one person won&apos;t work for another. Fitness is
            individual. Most people think strength and mobility are separate
            goals. They&apos;re not — one supports the other.
          </p>

          <ul data-reveal className="mt-10 grid grid-cols-1 gap-x-8 gap-y-3 text-sm text-bone-dim sm:grid-cols-2">
            {[
              "M.S. Kinesiology — SFSU (2023)",
              "ACSM Certified Personal Trainer",
              "KILO Personal Trainer & Strength Coach",
              "Barbell Rehab Methods",
              "Silver Sneakers Foundations",
              "10 years · Google & DIAKADI",
            ].map((c) => (
              <li key={c} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-acid" />
                {c}
              </li>
            ))}
          </ul>

          {/* Credential logos — knocked-out bone monochrome, unified on the dark canvas (brand §5) */}
          <div data-reveal className="mt-12 border-t border-line pt-8">
            <p className="mb-6 text-xs uppercase tracking-[0.28em] text-bone-dim/70">
              Educated &amp; Certified By
            </p>
            <div className="flex flex-wrap items-center gap-x-10 gap-y-7">
              {CREDS.map((c) => (
                <Image
                  key={c.label}
                  src={c.src}
                  alt={c.label}
                  width={160}
                  height={64}
                  className="h-11 w-auto object-contain opacity-55 transition-opacity duration-300 hover:opacity-100"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
