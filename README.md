# Spyglass Partners — Regional Market Intelligence

An interactive single-page market-intelligence briefing for Spyglass Partners. Pick a
market (National · Boston / HQ · Midwest · West Coast) and each tab renders the same
**ranked-urgency board** — hiring-demand segments scored by where demand is concentrated,
filterable by action window, re-sortable by heat, with click-to-expand detail rows.

It's a read/explore tool, not a form or transactional app. All data is static / in-memory.

Built with **React + TypeScript + Vite**, recreated pixel-closely from the design handoff
in `National Picture.dc.html`.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## Structure

- `src/data.ts` — the authoritative data model (four markets, twenty segments), copied
  verbatim from the design reference.
- `src/App.tsx` — the page: sticky nav, hero, tab bar, ranked-urgency board, callout,
  recommendation, footer. Holds the interactive state (`region`, `filter`, `sort`,
  `expanded`).
- `src/styles.css` — design tokens (navy accent, gold secondary, neutrals) and all
  component styling. Flat, square, rule-driven — border radius is 0 everywhere.

## Behavior

- **Tabs** switch market, reset the filter to "All", and open that market's top-ranked
  segment.
- **Filter chips** filter segments by action window; counts are live.
- **Sort toggle** — "By priority" (original per-market order) or "By heat" (descending
  heat, ties broken by rank). Rank numbers recompute to match the displayed order.
- **Rows** expand/collapse to reveal the profile, key signals, and nearshore angle.
- The **National** tab shows a two-column context row; **Boston / HQ** adds a verified-
  prospects callout; **West Coast** adds an italic scope note.

Settings mirror the reference props (`SETTINGS` in `App.tsx`): `defaultSort`,
`accentHottest`, `showBackdrop`.
