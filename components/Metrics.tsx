const STATS = [
  { value: "90", suffix: " lbs", label: "A.J.'s own transformation — 265 to 175" },
  { value: "8.5", suffix: "%", label: "Body-fat drop — Steve G., DIAKADI" },
  { value: "10", suffix: " yrs", label: "Coaching clients at Google & DIAKADI" },
];

export default function Metrics() {
  return (
    <section className="border-y border-line bg-surface/40">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
        {STATS.map((s) => (
          <div key={s.label} data-reveal className="px-8 py-14 text-center md:py-20">
            <p className="display text-[clamp(3.5rem,7vw,6rem)] text-bone">
              <span data-count={s.value}>0</span>
              <span className="text-acid">{s.suffix}</span>
            </p>
            <p className="mx-auto mt-3 max-w-[24ch] text-sm text-bone-dim">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
