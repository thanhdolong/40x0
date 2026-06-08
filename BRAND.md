# 40X0 Training — Brand & Tone Guide

> The single source of truth for the rebrand. Every page, component, and line of
> microcopy is measured against this document. If a decision isn't covered here,
> it should be made *in the spirit of* what's here — then added back.

---

## 1. What 40X0 is

A San Francisco strength-and-mobility coaching practice run by one coach, **A.J.
Harper**, out of DIAKADI. Three formats — in-person, online, self-directed — built
on one belief: **fitness is individual, and every rep should have a reason.**

The name `40X0` is a **lifting tempo** (4 seconds down, 0 pause, explosive up, 0
pause). It signals the brand promise in two characters: this is *deliberate,
prescribed, evidence-led* training — not vibes, not hype.

### Positioning statement
> For people who want to train with intent — not follow a generic workout list —
> 40X0 is the coach who explains the *why* behind every rep and builds the plan
> around your body, backed by real data (DEXA, 1RM, check-ins).

### The one-line promise (locked copy — never reword)
**Move Better. Lift Heavier. Last Longer.**

---

## 2. Personality

Think *a kinesiology master's degree with a barbell* — credentialed but
approachable, calm but strong. Five traits, in priority order:

1. **Honest** — "No sales pitch, just an honest conversation." We never inflate,
   never fake-scarcity, never promise overnight results.
2. **Evidence-led** — DEXA scans, 1RM math, periodization. Claims are backed by
   numbers that belong to a real person ("Steve G., 223 → 198").
3. **Individual** — "What works for one person won't work for another." We speak
   to *you*, never to "everyone."
4. **Plain-spoken** — Short sentences. Real words. No jargon we don't immediately
   explain.
5. **Quietly confident** — A.J. lost 90 lbs and has coached for a decade. We state
   it once, plainly, and let it stand. No shouting.

### Brand as a person
A.J. is the brand. First person ("I'll reach out", "the same system my clients
run") is correct and on-brand. Never ghost-write him into a faceless "we/our team."

---

## 3. Voice & tone

**Voice** (constant): direct, warm, precise, unhurried.
**Tone** (flexes by context): more reassuring on first contact, more technical on
methodology, more celebratory on results — but never loud.

### Do
- Lead with the benefit, back it with the mechanism. *"Built on real data, not guesswork."*
- Use real numbers and real names. Specificity = trust.
- Use second person ("you", "your") for the reader; first person ("I") for A.J.
- Keep sentences short. One idea per line.
- Acknowledge the reader's reality ("As a complete beginner it felt intimidating…").

### Don't
- ❌ Hype/urgency: "ACT NOW", "LIMITED SPOTS", "🔥 INSANE GAINS", "transform in 30 days".
- ❌ Bro-speak: "crush it", "beast mode", "no pain no gain", "grind".
- ❌ Vague superlatives with no proof: "the best", "world-class" (unless cited).
- ❌ Fabricated stats or averages. Only cite numbers that trace to a named source.
- ❌ Exclamation marks in body copy. (One, sparingly, is the ceiling.)

### Microcopy patterns (for NEW copy only — existing site copy is frozen)
| Context | On-brand | Off-brand |
|---|---|---|
| Primary CTA | "Start the Conversation" | "Sign up now!" |
| Secondary CTA | "View Training →" | "Learn the secrets" |
| Form button | "Send it →" | "SUBMIT" |
| Reassurance | "Response within 48 hours" | "We'll get back ASAP!!!" |
| Tool | "Know exactly how much to lift." | "Unlock your TRUE potential" |

> ⚠️ **Copy rule:** All text lifted from the live site is **verbatim and frozen**
> (headlines, the three service blurbs, testimonials, contact paragraph). New
> connective microcopy must match the patterns above.

---

## 4. Visual identity

### Logo / wordmark
`40X0` set in the display face, with the **X tinted acid-lime**. The tempo is the
mark — don't add a separate icon. Minimum clear space = the height of the "0".

### Color (matches `app/globals.css` `@theme` tokens)
| Token | Hex | Role |
|---|---|---|
| `--color-ink` | `#0A0A0A` | Primary background. The brand is dark-first. |
| `--color-surface` | `#141414` | Cards, panels |
| `--color-surface-2` | `#1C1C1C` | Raised panels |
| `--color-line` | `#2A2A2A` | Hairline borders, dividers |
| `--color-bone` | `#F0EDE8` | Primary text (warm off-white, never pure #FFF) |
| `--color-bone-dim` | `#A8A39B` | Secondary text |
| `--color-acid` | `#C8FF00` | **The signature.** One accent, used sparingly. |

**Acid-lime discipline:** it is a *scalpel, not a paintbrush*. Use it for one
thing per view — the key CTA, the payoff word, the active number. If everything is
lime, nothing is. Body copy is never lime.

> *Note on legacy:* the old Squarespace site used orange + teal accidentally
> (gym-shirt/CDN graphics). The rebrand deliberately consolidates to **ink + bone +
> one acid-lime**. This is a decision, not an oversight — keep it consistent. If the
> client wants to honor the old orange, swap `--color-acid` in one place; do not
> introduce a second accent.

### Typography
- **Display / headlines:** `Space Grotesk` (700/500). Tight tracking (`-0.02em`),
  near-1.0 line-height. Big and structural — headlines do the heavy lifting.
- **Body:** `Inter` (300/400/500). Generous line-height (~1.6), comfortable measure
  (≤ 65ch).
- **Eyebrows / labels:** Space Grotesk, uppercase, `0.28em` tracking, acid-lime.
- Never pure-white text on ink — use `--color-bone` to keep it warm and premium.

---

## 5. Imagery

Real photos of A.J. and DIAKADI only — **never stock**. Authenticity is the trust
engine. The catalogued, reusable assets live in `/public/images`:

| File | Content | Approved use |
|---|---|---|
| `aj-headshot.webp` | Clean arms-crossed portrait | About column, coach bio |
| `train-2.webp` | Overhead press, bright windows | Hero accent, In-Person tier |
| `train-5.webp` | Deadlift setup, moody back view | Section background, Online tier |
| `train-3.webp` | KILO group photo | Community / credential context |
| credential logos | ACSM · SFU · KILO · Silver Sneakers | Trust strip (small, mono) |

**Do not use as hero/feature imagery:** `feature.webp` and `train-4/6/7/8` — these
carry baked-in text ("MEET YOUR COACH", exercise labels). They may only appear, at
small size, where that label is *intentionally* the point (e.g. a future exercise-
library / "On Your Own" preview).

### Treatment (consistency rule)
All photography sits on the dark system, so it must be unified:
- **Darken + warm:** a subtle ink gradient overlay (top or edge → `--color-ink`) so
  text stays legible and photos melt into the page rather than floating as boxes.
- **Slight desaturation at rest** is acceptable; a quiet color/scale lift on hover
  is the only "reveal." No heavy filters, no duotone gimmicks.
- Use `next/image` always (sizing, lazy-load, AVIF/WebP).

---

## 6. Motion principles

Motion exists to **build trust and guide the eye**, never to show off.

1. **Purposeful** — every animation has a job (orient, reveal, confirm). If it
   doesn't, cut it.
2. **Calm & weighted** — `expo.out` / `power3`, ~0.8–1s, gentle stagger. Premium
   feels *settled*, not bouncy. No spring overshoot, no confetti.
3. **One hero moment** — the homepage load (headline stagger over the ambient
   backdrop) is *the* wow. Everything after is quieter scroll-reveal + count-ups.
4. **Respect the user** — honor `prefers-reduced-motion` everywhere; content must be
   fully usable with zero animation.
5. **60fps or cut it** — transform/opacity only. No layout-thrash animation.

Signature interactions: headline entrance stagger · count-up metrics · scroll-reveal
(40px rise + fade) · scroll-progress hairline · subtle parallax on media · difference-
blend cursor dot (desktop).

---

## 7. Layout & components

- **Dark canvas, generous whitespace.** Space is a premium signal — don't fill it.
- **Hairline borders** (`--color-line`), large radii (`rounded-2xl`/`3xl`), flat
  surfaces. No drop-shadows, no glassmorphism, no gradients except the ambient
  hero/section glow.
- **Max width** `1400px`, gutters `1.5rem` mobile / `2.5rem` desktop.
- **Buttons:** primary = acid pill on ink; secondary = bone text, hairline border,
  fills toward bone on hover. Pills (`rounded-full`) everywhere for CTAs.
- **One CTA per section.** The whole site funnels to *"Start the Conversation."*

---

## 8. Accessibility (non-negotiable)

- Contrast ≥ 4.5:1 for body text (bone-on-ink passes; never put body text in lime).
- Acid-lime is only legible on ink as **large text or fills** — never small lime
  body copy on dark.
- Visible focus states, semantic landmarks, alt text on every meaningful image.
- Fully operable + readable with motion disabled and via keyboard.

---

## 9. The 10-second gut check

Before shipping anything, ask:
1. Does it sound like A.J. — honest, plain, sure of itself without shouting?
2. Is the acid-lime doing exactly one job here?
3. Is every claim traceable to a real number or a real person?
4. Would it still work with animations off and on a phone?
5. Is there *less* I could put here?

If yes to all five, it's on brand.
