const QUOTES = [
  {
    quote:
      "As a complete beginner it initially felt very intimidating, but AJ's approach was thoughtful, supportive, and highly adaptive to my needs.",
    name: "Vivian Z.",
    where: "DIAKADI",
  },
  {
    quote:
      "In the year we've worked together he's helped me hit my goals, build strength, gain technical knowledge, and feel better in my body and its capabilities. 10/10.",
    name: "Ashli M.",
    where: "DIAKADI",
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-28 md:px-10 md:py-40">
      <p data-reveal className="eyebrow mb-12">
        Proof
      </p>

      {/* Feature case study — Steve G. */}
      <div
        data-reveal
        className="grid grid-cols-1 gap-10 rounded-3xl border border-line bg-surface p-8 md:grid-cols-[auto_1fr] md:items-center md:gap-16 md:p-14"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="display text-[clamp(2.75rem,9vw,6rem)] text-bone-dim">223</span>
          <span className="display text-3xl text-acid md:text-4xl">→</span>
          <span className="display text-[clamp(2.75rem,9vw,6rem)] text-acid">198</span>
          <span className="self-end pb-2 text-sm text-bone-dim">lbs</span>
        </div>
        <div>
          <p className="display text-[clamp(1.35rem,2.6vw,2.1rem)] leading-snug text-bone">
            “When we started, I was 223 pounds and felt stuck. Today I&apos;m
            down to 198 pounds, my body fat has dropped 8.5%, and I&apos;ve never
            felt stronger, healthier, or more comfortable in my own skin.”
          </p>
          <p className="mt-6 text-sm text-bone-dim">
            <span className="text-bone">Steve G.</span> — DIAKADI
          </p>
        </div>
      </div>

      {/* Supporting quotes */}
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        {QUOTES.map((q) => (
          <figure
            key={q.name}
            data-reveal
            className="flex flex-col justify-between rounded-2xl border border-line bg-surface/60 p-8"
          >
            <div>
              <span className="text-acid">★★★★★</span>
              <blockquote className="mt-5 text-lg leading-relaxed text-bone">
                {q.quote}
              </blockquote>
            </div>
            <figcaption className="mt-6 text-sm text-bone-dim">
              <span className="text-bone">{q.name}</span> — {q.where}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
