// 1RM & Load Planner — calculation core.
// Faithful to the original 40X0 calculator's tables, adapted/cleaned.

export type Unit = "lbs" | "kg";

// Fraction of 1RM achievable for a given rep count (rep-max % table).
const PCT: Record<number, number> = {
  1: 1, 2: 0.94, 3: 0.9, 4: 0.88, 5: 0.85, 6: 0.83, 7: 0.8, 8: 0.78,
  9: 0.76, 10: 0.74, 11: 0.72, 12: 0.7, 13: 0.68, 14: 0.67, 15: 0.66,
  16: 0.65, 17: 0.63, 18: 0.62, 19: 0.61, 20: 0.6,
};

// How far the bottom step sits below the top set, by number of sets.
const SPREAD: Record<number, number> = {
  2: 0.05, 3: 0.05, 4: 0.075, 5: 0.1, 6: 0.125, 7: 0.15, 8: 0.175,
  9: 0.2, 10: 0.225, 11: 0.25, 12: 0.275,
};

export const EXERCISES = [
  "Back Squat", "Front Squat", "Deadlift", "Bench Press",
  "Incline Press", "Overhead Press", "Dips", "Chin-up",
] as const;

export const WEEKS = [
  { week: 1, label: "Week 1", defaultPct: -0.05, tag: "Building In" },
  { week: 2, label: "Week 2", defaultPct: 0, tag: "Coordinating" },
  { week: 3, label: "Week 3", defaultPct: 0.025, tag: "Expressing" },
] as const;

const WARMUP_SCHEME = [
  { reps: 6, pct: 0.5 },
  { reps: 4, pct: 0.75 },
  { reps: 2, pct: 0.9 },
];

export const pctOfMax = (reps: number) =>
  PCT[Math.max(1, Math.min(20, Math.round(reps)))] ?? 0.6;

const spread = (sets: number) => SPREAD[sets] ?? 0.1;

/** Round to a usable plate weight. Micro plates → nearest 1, else → nearest 5. */
export const plateRound = (w: number, micro: boolean) =>
  micro ? Math.round(w) : Math.round(w / 5) * 5;

/** Format a number: integer if whole, else one decimal. */
export const fmt = (n: number | null) =>
  n == null || isNaN(n) ? "—" : n % 1 === 0 ? String(n) : n.toFixed(1);

/** Estimated 1RM from a top set: weight ÷ %1RM(reps). Rounded to 0.5. */
export function estimate1RM(weight: number, reps: number): number {
  const raw = weight / pctOfMax(reps);
  return Math.round(raw * 2) / 2;
}

/** Working weight for a target rep count from a known/estimated 1RM. */
export const weightForReps = (oneRm: number, reps: number) =>
  oneRm * pctOfMax(reps);

/** Ascending step-load ladder of `sets` sets ending at `topWeight`. */
export function stepLoad(topWeight: number, sets: number, micro: boolean): number[] {
  if (sets <= 1) return [plateRound(topWeight, micro)];
  const bottom = topWeight * (1 - spread(sets));
  return Array.from({ length: sets }, (_, i) =>
    plateRound(bottom + (topWeight - bottom) * (i / (sets - 1)), micro)
  );
}

/** Warm-up ramp leading into a bottom working set. */
export function warmupSets(bottomWeight: number, micro: boolean) {
  return WARMUP_SCHEME.map((s, i) => ({
    setNum: i + 1,
    reps: s.reps,
    weight: plateRound(bottomWeight * s.pct, micro),
  }));
}
