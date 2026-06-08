"use client";

import { useMemo, useState } from "react";
import {
  EXERCISES,
  WEEKS,
  estimate1RM,
  weightForReps,
  stepLoad,
  warmupSets,
  plateRound,
  fmt,
  type Unit,
} from "@/lib/planner";

/* ---------- small shared controls ---------- */

function Toggle<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div className="inline-flex rounded-full border border-line p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
            value === o.value ? "bg-acid text-ink" : "text-bone-dim hover:text-bone"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

const numField =
  "w-full rounded-lg border border-line bg-ink px-4 py-3 text-bone outline-none transition-colors focus:border-acid tabular-nums";

function Ladder({
  sets,
  unit,
  topReps,
}: {
  sets: number[];
  unit: Unit;
  topReps: number;
}) {
  return (
    <div className="mt-4 space-y-1.5">
      {sets.map((w, i) => {
        const isTop = i === sets.length - 1;
        return (
          <div
            key={i}
            className={`flex items-center justify-between gap-4 rounded-lg px-4 py-2.5 text-sm tabular-nums ${
              isTop ? "bg-acid/10 ring-1 ring-acid/40" : "bg-ink/50"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <span className="text-bone-dim">Set {i + 1}</span>
              {isTop ? (
                <span className="rounded bg-acid/15 px-1.5 py-0.5 text-[0.65rem] uppercase tracking-wider text-acid">
                  Top set
                </span>
              ) : (
                i === 0 &&
                sets.length > 1 && (
                  <span className="text-[0.65rem] uppercase tracking-wider text-bone-dim/50">
                    Start
                  </span>
                )
              )}
            </span>
            <span className="flex items-baseline gap-4">
              <span className="text-bone-dim/60">×{topReps}</span>
              <span
                className={`w-[5.5rem] text-right ${
                  isTop ? "font-medium text-acid" : "text-bone"
                }`}
              >
                {fmt(w)} {unit}
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

function WarmUp({
  bottom,
  unit,
  micro,
}: {
  bottom: number;
  unit: Unit;
  micro: boolean;
}) {
  const [open, setOpen] = useState(false);
  const sets = warmupSets(bottom, micro);
  return (
    <div className="mt-3">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="text-xs uppercase tracking-widest text-bone-dim transition-colors hover:text-acid"
      >
        {open ? "▲ Hide warm-up" : "▼ Show warm-up"}
      </button>
      {open && (
        <div className="mt-3 space-y-1.5 rounded-lg border border-line bg-ink/40 p-3">
          {sets.map((s) => (
            <div
              key={s.setNum}
              className="flex items-center justify-between gap-4 text-sm tabular-nums text-bone-dim"
            >
              <span>Warm-up {s.setNum}</span>
              <span className="flex items-baseline gap-4">
                <span className="text-bone-dim/60">×{s.reps}</span>
                <span className="w-[5.5rem] text-right text-bone">
                  {fmt(s.weight)} {unit}
                </span>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- a single phase-week card ---------- */

function PhaseCard({
  base,
  weekPct,
  sets,
  unit,
  micro,
  reps,
  label,
  tag,
}: {
  base: number;
  weekPct: number;
  sets: number;
  unit: Unit;
  micro: boolean;
  reps: number;
  label: string;
  tag: string;
}) {
  const [pct, setPct] = useState(weekPct);
  const top = base * (1 + pct);
  const ladder = stepLoad(top, sets, micro);
  const fmtPct = `${pct >= 0 ? "+" : ""}${(pct * 100).toFixed(1)}%`;

  return (
    <div className="rounded-2xl border border-line bg-ink/50 p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="display text-lg text-bone">{label}</p>
          <p className="text-xs uppercase tracking-widest text-acid">{tag}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Decrease percentage"
            onClick={() => setPct((p) => Math.round((p - 0.025) * 1000) / 1000)}
            className="h-7 w-7 rounded-full border border-line text-bone-dim transition-colors hover:border-acid hover:text-acid"
          >
            −
          </button>
          <span className="w-14 text-center text-sm tabular-nums text-bone">
            {fmtPct}
          </span>
          <button
            type="button"
            aria-label="Increase percentage"
            onClick={() => setPct((p) => Math.round((p + 0.025) * 1000) / 1000)}
            className="h-7 w-7 rounded-full border border-line text-bone-dim transition-colors hover:border-acid hover:text-acid"
          >
            +
          </button>
        </div>
      </div>
      <p className="mt-3 text-sm text-bone-dim">
        Top set{" "}
        <strong className="text-bone">
          {fmt(plateRound(top, micro))} {unit}
        </strong>{" "}
        · {sets} sets × {reps}
      </p>
      <Ladder sets={ladder} unit={unit} topReps={reps} />
      <WarmUp bottom={ladder[0]} unit={unit} micro={micro} />
    </div>
  );
}

/* ---------- the tool ---------- */

export default function Planner() {
  const [exercise, setExercise] = useState<string>("Back Squat");
  const [unit, setUnit] = useState<Unit>("lbs");
  const [micro, setMicro] = useState(false);
  const [weight, setWeight] = useState("225");
  const [topReps, setTopReps] = useState("5");
  const [targetSets, setTargetSets] = useState("4");
  const [targetReps, setTargetReps] = useState("5");

  const calc = useMemo(() => {
    const w = parseFloat(weight);
    const tr = parseInt(topReps, 10);
    const ts = parseInt(targetSets, 10);
    const gr = parseInt(targetReps, 10);
    const valid = w > 0 && tr >= 1 && tr <= 20;
    const oneRm = valid ? estimate1RM(w, tr) : 0;
    const setsOk = valid && ts >= 1 && ts <= 12 && gr >= 1 && gr <= 20;
    const base = setsOk ? weightForReps(oneRm, gr) : 0;
    return {
      valid,
      setsOk,
      oneRm,
      base,
      ladder: setsOk ? stepLoad(plateRound(base, micro), ts, micro) : [],
      reps: gr,
      sets: ts,
    };
  }, [weight, topReps, targetSets, targetReps, micro]);

  return (
    <section id="planner" className="mx-auto max-w-[1400px] px-6 pb-28 md:px-10 md:pb-40">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Intro copy */}
        <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-6">Free Tool</p>
          <h2 className="display text-[clamp(2rem,4.5vw,3.75rem)] leading-tight text-bone">
            Know exactly how much to lift.
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-bone-dim">
            The 1RM &amp; Load Planner estimates your one-rep max and maps the
            working loads for every set — the same numbers behind every program
            40X0 runs.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-bone-dim">
            {[
              "Estimated 1RM from any work set",
              "Auto step-loaded working sets + warm-ups",
              "A 3-week wave you can actually run",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-acid" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* The tool */}
        <div
          data-reveal
          className="grain relative overflow-hidden rounded-3xl border border-line bg-surface p-6 sm:p-8"
        >
          {/* 01 — Your lift */}
          <Step n="01" title="Your Lift" />
          <div className="flex flex-wrap gap-2">
            {EXERCISES.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setExercise(ex)}
                className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                  exercise === ex
                    ? "border-acid bg-acid/10 text-acid"
                    : "border-line text-bone-dim hover:border-bone/40 hover:text-bone"
                }`}
              >
                {ex}
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-end gap-x-8 gap-y-5">
            <div>
              <p className="mb-2 text-xs uppercase tracking-widest text-bone-dim">
                Units
              </p>
              <Toggle
                value={unit}
                onChange={setUnit}
                options={[
                  { value: "lbs", label: "lbs" },
                  { value: "kg", label: "kg" },
                ]}
              />
            </div>
            <div>
              <p className="mb-2 text-xs uppercase tracking-widest text-bone-dim">
                Micro plates?
              </p>
              <Toggle
                value={micro ? "yes" : "no"}
                onChange={(v) => setMicro(v === "yes")}
                options={[
                  { value: "no", label: "No" },
                  { value: "yes", label: "Yes" },
                ]}
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:max-w-sm">
            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-widest text-bone-dim">
                Top set ({unit})
              </span>
              <input
                type="number"
                inputMode="decimal"
                min={1}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className={numField}
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-widest text-bone-dim">
                Reps (1–20)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={20}
                value={topReps}
                onChange={(e) => setTopReps(e.target.value)}
                className={numField}
              />
            </label>
          </div>

          {/* Big ES1RM result */}
          <div className="mt-6 flex items-center justify-between rounded-2xl border border-line bg-ink/60 px-6 py-5">
            <span className="text-xs uppercase tracking-[0.28em] text-bone-dim">
              Estimated 1RM
            </span>
            <span className="display text-4xl leading-none text-acid">
              {calc.valid ? `${fmt(calc.oneRm)} ${unit}` : "—"}
            </span>
          </div>

          {/* 02 — Working sets */}
          <div className="mt-10">
            <Step n="02" title="Working Sets" />
            <div className="grid grid-cols-2 gap-4 sm:max-w-sm">
              <label className="flex flex-col gap-2">
                <span className="text-xs uppercase tracking-widest text-bone-dim">
                  Sets (1–12)
                </span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={12}
                  value={targetSets}
                  onChange={(e) => setTargetSets(e.target.value)}
                  className={numField}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-xs uppercase tracking-widest text-bone-dim">
                  Reps (1–20)
                </span>
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={20}
                  value={targetReps}
                  onChange={(e) => setTargetReps(e.target.value)}
                  className={numField}
                />
              </label>
            </div>
            {calc.setsOk ? (
              <>
                <Ladder sets={calc.ladder} unit={unit} topReps={calc.reps} />
                <WarmUp bottom={calc.ladder[0]} unit={unit} micro={micro} />
              </>
            ) : (
              <p className="mt-4 text-sm text-bone-dim/70">
                Enter a valid top set, sets and reps to see your loads.
              </p>
            )}
          </div>

          {/* 03 — Phase plan */}
          {calc.setsOk && (
            <div className="mt-10">
              <Step n="03" title="3-Week Phase Plan" />
              <p className="-mt-2 mb-5 text-sm text-bone-dim">
                Each week adjusts from your {calc.reps}RM of{" "}
                <strong className="text-bone">
                  {fmt(plateRound(calc.base, micro))} {unit}
                </strong>
                . Tune the percentage and sets per week as needed.
              </p>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {WEEKS.map((wk) => (
                  <PhaseCard
                    key={wk.week}
                    base={calc.base}
                    weekPct={wk.defaultPct}
                    sets={calc.sets}
                    unit={unit}
                    micro={micro}
                    reps={calc.reps}
                    label={wk.label}
                    tag={wk.tag}
                  />
                ))}
              </div>
            </div>
          )}

          <p className="mt-8 text-xs text-bone-dim/60">
            Estimates based on a standard rep-max table — a starting point, not a
            max attempt. Your real numbers come from coaching.
          </p>
        </div>
      </div>
    </section>
  );
}

function Step({ n, title }: { n: string; title: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="display text-2xl text-line">{n}</span>
      <h3 className="display text-xl text-bone">{title}</h3>
    </div>
  );
}
