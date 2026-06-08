export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-10">
        <a href="#top" className="display text-2xl text-bone">
          40<span className="text-acid">X</span>0
          <span className="ml-2 align-middle text-sm font-normal text-bone-dim">
            Training
          </span>
        </a>
        <p className="max-w-xs text-sm text-bone-dim">
          Move Better. Lift Heavier. Last Longer.
        </p>
        <div className="flex flex-col gap-1 text-sm text-bone-dim">
          <a className="hover:text-acid" href="mailto:aj@40x0training.com">
            aj@40x0training.com
          </a>
          <a
            className="hover:text-acid"
            href="https://instagram.com/40x0training"
            target="_blank"
            rel="noreferrer"
          >
            @40x0training
          </a>
        </div>
      </div>
      <div className="border-t border-line py-6 text-center text-xs text-bone-dim/60">
        © {new Date().getFullYear()} 40X0 Training · DIAKADI, San Francisco
      </div>
    </footer>
  );
}
