# Amtreol Motion System

Shared motion foundation for the Amtreol web2026 site. Everything here is
governed by a single set of tokens (`lib/motion/tokens.ts`) mirrored as CSS
variables in `app/globals.css :root` (`--motion-*`).

## Personality

Controlled, industrial, precise, calm, confident, premium, physical,
purposeful. Never playful, cartoonish, bouncy, neon, or template-like.

## Core principles

1. **Purpose before effect.** Motion must communicate hierarchy, state, or
   direction — never decorate for its own sake.
2. **One primary motion per viewport.** A hero or a section header gets the
   attention; the rest stays quiet.
3. **Small, physical distances.** UI entrances travel 8–32px. No 100–300px
   whooshes for normal content.
4. **Natural deceleration.** All entrances ease out (`ease-standard`). No
   bounce, elastic, overshoot, or spring wobble.
5. **Quick interaction feedback.** Hover/press/state changes use `instant` /
   `fast` durations.
6. **Motion stops.** No endless float/spin/pulse for body content. Ambient
   loops are reserved for the 3D hero and explicit decorative moments.
7. **Mobile and reduced-motion simplification.** Small screens drop stagger
   and travel; `prefers-reduced-motion: reduce` collapses everything to a
   short opacity fade (or nothing at all — content stays visible).

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `DURATIONS.instant` | 100ms | micro-interactions, toggles |
| `DURATIONS.fast` | 200ms | hover, button feedback |
| `DURATIONS.normal` | 320ms | standard reveals, accordions |
| `DURATIONS.slow` | 550ms | section entrances, group staggers |
| `DURATIONS.cinematic` | 900ms | hero, film transition |
| `DISTANCES.small` | 8px | micro offsets |
| `DISTANCES.medium` | 16px | default reveal travel |
| `DISTANCES.large` | 24px | generous entrances |
| `DISTANCES.max` | 32px | absolute UI cap |
| `STAGGERS.tight` | 50ms | dense grids, badge clusters |
| `STAGGERS.standard` | 90ms | default groups |
| `STAGGERS.editorial` | 130ms | sparse, editorial content |

**Easings** (`EASINGS`): `standard` `[0.22,1,0.36,1]` (default),
`enter` `[0.11,0.7,0.25,1]`, `exit` `[0.4,0,1,1]`, `cinematic`
`[0.16,1,0.3,1]`, `linear` `[0,0,1,1]` (scrub-linked only).

Do not hardcode durations/easings/distances in components — import from
`lib/motion/tokens.ts` or use the CSS variables.

## Reusable components (`lib/motion/MotionReveal.tsx`)

### `MotionReveal`

Single-element entrance reveal.

```tsx
<MotionReveal variant="fade-up">…</MotionReveal>
<MotionReveal variant="mask" duration={DURATIONS.slow}>…</MotionReveal>
<MotionReveal variant="scale-soft">…</MotionReveal>
```

Props: `variant` (`fade | fade-up | fade-down | fade-left | fade-right |
mask | scale-soft`), `delay` (s), `duration` (s), `distance` (px override),
`amount` (visibility fraction), `className`, `style`.

### `MotionRevealGroup`

Staggered group entrance. One shared IntersectionObserver drives the whole
group; each child is wrapped in a div and revealed in sequence.

```tsx
<MotionRevealGroup stagger={STAGGERS.standard} className="grid">
  {items.map((item) => <Card key={item.id} />)}
</MotionRevealGroup>
```

Props: same as `MotionReveal` plus `stagger` (s).

Note: children are wrapped in `<div>`s. For flex/grid containers, keep the
wrappers layout-transparent — see the `.badges-container > div` /
`.cta-buttons > div` rules in `app/globals.css`.

### Hooks (`lib/motion/hooks.ts`)

- `useHydrated()` — true only after client hydration (SSR-safe).
- `useReducedMotionPreference()` — live `prefers-reduced-motion` signal.
- `useMotionProfile()` — `{ reduced, mobile, weak }` device/motion profile.
- `useInViewportOnce(options)` — `{ ref, inView }`, animate-once semantics.

## SSR / progressive enhancement

The legacy `components/Reveal.tsx` writes inline `opacity:0` into server
HTML, so no-JS clients receive invisible content. The new components render
children **fully visible in SSR** and only apply the hidden starting state
after hydration (`useLayoutEffect`, before first paint):

- No-JS clients always see the content.
- JS clients get the reveal with no visible flash.
- Framer Motion `initial={false}` + a `duration: 0` apply step prevents any
  fade-out when the hidden state is installed.

## Reduced motion & mobile behavior

- **Reduced motion:** content renders fully visible with no animation
  (matches the global `prefers-reduced-motion` CSS block in
  `app/globals.css`). No spatial travel, no stagger, no masks.
- **Mobile (≤767px):** travel drops to 8px, group staggers are disabled,
  `scale-soft` and directional variants collapse to opacity only.
- **Weak devices:** `MotionProfile.weak` is available for consumers that
  need to drop heavier effects.

## When NOT to animate

- Body copy entrances beyond a subtle fade-up (no character/word effects).
- Width, height, top/left, margin, or full-screen blur animations.
- Replaying reveals on every scroll pass (default is animate-once).
- Anything that requires per-frame React state — use refs / motion values.
- Competing with the hero: if a section already has a primary motion,
  sub-elements stay quiet.

## Motion ownership

| Concern | Owner |
| --- | --- |
| UI reveals, toggles, transitions | Framer Motion (`lib/motion/*`) |
| Scroll-linked / scrub / pin | GSAP ScrollTrigger (`HomeTransition`, `SmoothScroll`) |
| 3D scene motion | Three.js `useFrame` (`components/3d/*`) |
| Ambient keyframes (marquee, sheen, dots) | CSS (`app/globals.css`) |

Never use Framer Motion and GSAP on the same element.

## Migration status

- Stage 1 (representative set): `SectionHeader` (heading),
  `QuickProductionNotes` (badge group), `FinalCTA` (CTA group),
  `CompanyOverview` media placeholder (`scale-soft`).
- The legacy `components/Reveal.tsx` is intentionally left in place for the
  remaining ~80 call sites; migration is a later stage.
