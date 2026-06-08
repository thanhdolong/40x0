import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grain relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="aurora" aria-hidden />
      <div className="relative z-10">
        <p className="eyebrow mb-6">Error 404</p>
        <h1 className="display text-[clamp(3rem,12vw,8rem)] leading-none text-bone">
          Missed the <span className="text-acid">rep.</span>
        </h1>
        <p className="mx-auto mt-8 max-w-md text-lg text-bone-dim">
          This page doesn&apos;t exist — but your next session does. Let&apos;s
          get you back on track.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex rounded-full bg-acid px-7 py-3.5 text-base font-medium text-ink transition-transform hover:scale-105"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
