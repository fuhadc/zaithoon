# Zaytoon Design System

Luxury healthcare visual language — warm clinic interior, Japanese minimalism, Apple-level restraint.

## Principles

1. **One composition** — the first viewport is brand + one headline + one supporting line + CTAs + one dominant image.
2. **No template cards** — cards appear only when they hold interaction (forms, FAQ).
3. **Quiet motion** — fade/slide reveals, magnetic buttons, soft particles. Never flashy.
4. **Warm materials** — walnut, cream, gold accent. Clinical cleanliness without cold blue tech.

## Color tokens

| Token | Hex | Usage |
|-------|-----|-------|
| Warm white | `#FAF8F5` | Page background |
| Cream | `#F3EEE6` | Alternating sections |
| Soft beige | `#E8DFD3` | Borders, soft fills |
| Dark walnut | `#3D2B1F` | Secondary text / accents |
| Chocolate | `#2A1F18` | Hero, dark bands, primary |
| Gold | `#C4A574` | CTAs, thin rules, focus rings |
| Light gray | `#D6D0C8` | Subtle dividers |

CSS variables live in `src/app/globals.css` and map into Tailwind via `@theme inline`.

Dark mode keeps the brand palette stable and only swaps semantic surfaces (`background`, `foreground`, `card`, `border`, `muted`) — never pure black.

## Typography

| Role | Font | Notes |
|------|------|-------|
| Display | Syne | Headlines, brand wordmarks |
| Body | Manrope | UI, paragraphs, forms |

Tracking on eyebrows is restrained (`0.18em` uppercase) with a short gold rule. Headlines use tight tracking and `text-balance`.

## Spacing & layout

- Max content width: `max-w-7xl`
- Section vertical rhythm: `py-24` / `lg:py-32`
- Media radii: `rounded-2xl` for photos
- Buttons: `rounded-lg` (not pills)

## Motion

| Interaction | Implementation |
|-------------|----------------|
| Page enter | Luxury loader (session once) |
| Scroll | Framer `Reveal` / `Stagger` |
| Hero | Soft enter fades only |
| Cursor | Custom ring (fine pointer only) |

Duration language: ~0.7–0.85s, ease `[0.22, 1, 0.36, 1]`.

## Components

- `Button` — default / gold / outline / ghost / glass (no glow shadows)
- `SectionHeader` — rule + muted eyebrow + title + body
- `PageHero` — inner-page dark hero band
- Nav — soft opaque bar on scroll / menu open

## Accessibility

- Focus rings use gold at ~40% opacity
- Respect `pointer: fine` for custom cursor
- RTL via `dir="rtl"` when locale is `ar`
- Images always provide meaningful `alt` from content seed

## Do not

- Purple gradients, neon glow, heavy multi-shadow stacks
- Dense newspaper grids or hairline broadsheet layouts
- Stat strips / badge piles in the hero
- Overlay stickers on hero media
- Triple CTA clusters, particles, or gold radial glows
