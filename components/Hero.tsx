import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="top"
      className="grain relative flex min-h-screen items-center overflow-hidden"
    >
      <div className="aurora" aria-hidden />

      {/* Real training photo, gradient-masked into the ink canvas (brand §5) */}
      <div className="absolute inset-y-0 right-0 z-[2] w-full md:w-[55%]" aria-hidden>
        <Image
          src="/images/train-2.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 768px) 100vw, 55vw"
          className="object-cover object-[center_20%] opacity-40 md:opacity-70"
        />
        {/* fade left → ink so headline stays legible */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent md:via-ink/30" />
        {/* fade bottom → ink */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 pb-20 pt-36 md:px-10">
        <p data-hero className="eyebrow mb-8">
          San Francisco · DIAKADI
        </p>

        <h1 className="display max-w-[14ch] text-[clamp(2.75rem,9vw,8rem)] text-bone">
          <span data-hero className="block">
            Move Better.
          </span>
          <span data-hero className="block">
            Lift Heavier.
          </span>
          <span data-hero className="block text-acid">
            Last Longer.
          </span>
        </h1>

        <p
          data-hero
          className="mt-10 max-w-xl text-lg leading-relaxed text-bone-dim"
        >
          Three ways to train with A.J. Harper — in-person, online, and
          self-directed. Built on real data, not guesswork.
        </p>

        <div data-hero className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="rounded-full bg-acid px-7 py-3.5 text-base font-medium text-ink transition-transform hover:scale-105"
          >
            Start the Conversation
          </a>
          <a
            href="#train"
            className="rounded-full border border-line px-7 py-3.5 text-base text-bone transition-colors hover:border-bone"
          >
            View Training →
          </a>
        </div>

        <div
          data-hero
          className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-bone-dim"
        >
          <span className="inline-flex items-center gap-2">
            <span className="text-acid" aria-hidden>
              ★★★★★
            </span>
            5-star client reviews
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-line sm:inline-block" />
          <span>Coaching at DIAKADI, SF</span>
          <span className="hidden h-1 w-1 rounded-full bg-line sm:inline-block" />
          <span>Reply within 48 hours</span>
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-bone-dim">
        <span className="block h-10 w-px animate-pulse bg-gradient-to-b from-bone-dim to-transparent" />
      </div>
    </section>
  );
}
