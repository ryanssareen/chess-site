# Chess Site UI — how to build with this design system

A small, **dark-themed chess UI kit** (React + Tailwind v3). Components are
imported from the bundle global `window.ChessSite` and styled with Tailwind
utility classes against a custom indigo/emerald theme.

## Setup — no provider, but a dark canvas is required
There is **no provider to wrap**: every component is self-contained and prop-
driven. The one hard requirement is the **background**: these components use
light text and translucent (`bg-white/5`, `bg-white/10`) surfaces and are
designed to sit on the dark navy app background. The bundled `styles.css` sets
`html, body` to the radial-gradient navy canvas (`#0f172a`) — keep page/section
backgrounds dark or text and glassy borders will be unreadable.

## Styling idiom — Tailwind utilities + this theme's custom tokens
Style with Tailwind utility classes. Beyond stock Tailwind, this DS defines a
custom palette and shadow (use these exact names):

| Family | Classes | Use |
|---|---|---|
| Brand indigo | `bg-primary` (`#4F46E5`) · `bg-primary-dark` (`#312E81`) · `text-primary` · `bg-primary/20` | primary actions, accent chips, highlights |
| Board | `bg-board-light` (`#F0D9B5`) · `bg-board-dark` (`#B58863`) | chessboard square tints |
| Active / positive | `bg-emerald-500/15` · `border-emerald-400/50` · `text-emerald-400` | "your turn" / live state |
| Glass surfaces | `bg-white/5` · `bg-white/10` · `border-white/5` · `border-white/15` | cards, chips, insets on the dark canvas |
| Text ramp | `text-slate-100` (primary) · `text-slate-300` / `text-slate-400` / `text-slate-500` (muted) | dark-theme text |
| Glow | `shadow-glow` (`0 10px 50px rgba(79,70,229,0.25)`) | brand glow on active surfaces / CTAs |

Type is **Space Grotesk** (`font-sans`). Radii are generous (`rounded-2xl`,
`rounded-full`). Prefer composing real DS components over hand-rolling; use
utilities only for layout glue (flex/grid/gap).

## Components
- **GameHeader** — `game: GameState`. Renders the white-vs-black matchup row
  with usernames, ratings, and a time-control chip. Pure presentational.
- **MoveList** — `moves: Move[]`. Scrollable two-column SAN move list (white /
  black per row); shows "No moves yet" when empty.
- **EvalBar** — `score?: string` (e.g. `"+1.8"`, `"-3.4"`, `"M5"`),
  `perspective?: 'white' | 'black'`, `className?`. Tall vertical engine eval
  gauge; the white fill grows with White's advantage. Give it height (it is
  `min-h-[360px]`, designed to flank a board).
- **TimerBar** — `value: number` (ms remaining), `active?`, `label?`,
  `lastMoveAt?`. Player clock; `active` adds the emerald glow and, when mounted
  live, counts down via requestAnimationFrame.

## Where the truth lives
Read the bound `styles.css` (and its `@import`ed `_ds_bundle.css`) for the exact
compiled tokens, and each component's `<Name>.d.ts` (the prop contract) and
`<Name>.prompt.md` before composing.

## One idiomatic snippet
```jsx
<div className="rounded-2xl border border-white/5 bg-white/5 p-4">
  <GameHeader game={game} />
  <div className="mt-4 flex gap-4">
    <EvalBar score="+1.8" perspective="white" />
    <div className="flex-1 space-y-4">
      <TimerBar value={92000} active label="Your clock" />
      <MoveList moves={game.moves} />
    </div>
  </div>
</div>
```
