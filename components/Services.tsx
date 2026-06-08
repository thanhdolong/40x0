import Image from "next/image";

const SERVICES = [
  {
    n: "01",
    title: "Train With Me In-Person",
    body: "Hands-on coaching at DIAKADI. Every set coached, every rep cued, the program adjusted in real time based on how you move that day.",
    tag: "Most personalized",
    img: "/images/train-2.webp",
  },
  {
    n: "02",
    title: "Train With Me Online",
    body: "Full programming, check-ins, and coaching remotely. Includes a complimentary DEXA scan so every decision is built on real data, not guesswork.",
    tag: "Data-driven",
    img: "/images/train-5.webp",
  },
  {
    n: "03",
    title: "Train on Your Own",
    body: "The same periodized system my coached clients run. Built for people who want structure and a reason behind every rep, not just a workout list.",
    tag: "Self-directed",
    img: "/images/train-1.webp",
  },
];

export default function Services() {
  return (
    <section id="train" className="mx-auto max-w-[1400px] px-6 py-28 md:px-10 md:py-40">
      <div data-reveal className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 className="display max-w-[16ch] text-[clamp(2.25rem,5vw,4.5rem)] text-bone">
          Three Ways to Train.
        </h2>
        <p className="max-w-sm text-bone-dim">
          One philosophy, three formats. Pick the level of contact that fits
          your life — the system behind it stays the same.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {SERVICES.map((s) => (
          <article
            key={s.n}
            data-reveal
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface p-8 transition-colors duration-500 hover:border-acid/60 md:min-h-[420px]"
          >
            {/* dim real photo, lifts on hover (brand §5) */}
            <Image
              src={s.img}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="absolute inset-0 object-cover opacity-10 grayscale transition-all duration-700 group-hover:scale-105 group-hover:opacity-30 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/85 to-surface/60" />
            <div className="relative z-10">
              <span className="display text-5xl text-line transition-colors duration-500 group-hover:text-acid">
                {s.n}
              </span>
              <h3 className="display mt-8 text-2xl text-bone">{s.title}</h3>
              <p className="mt-4 leading-relaxed text-bone-dim">{s.body}</p>
            </div>
            <div className="relative z-10 mt-8 border-t border-line pt-5">
              <span className="block text-[0.62rem] font-medium uppercase tracking-[0.16em] text-acid">
                {s.tag}
              </span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-bone-dim transition-colors duration-300 group-hover:text-bone">
                Learn more
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
