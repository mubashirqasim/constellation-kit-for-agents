# constellation-kit — overview deck

A 9-slide overview of the toolkit: agent-neutral guidance, the three project shapes, contracts,
scoped rules, progressive disclosure, guardrails, and the new/existing apply workflow.

- **`build_deck.js`** — the source of truth. A single, dependency-light Node script that draws the
  deck with shapes and glyphs (no image assets to keep in sync).
- **`Constellation_Kit_Overview.pptx`** — the generated output (committed for convenience).

## Build

```bash
node presentation/build_deck.js
```

Needs [`pptxgenjs`](https://github.com/gitbrent/PptxGenJS) — a local `node_modules` install or a
global one (`npm i -g pptxgenjs`). No other dependencies. Output:
`presentation/Constellation_Kit_Overview.pptx`.

## Keep it current (living docs)

This deck and the companion **`../project_chart.html`** are part of the kit's own living-docs rule:
when the kit changes materially — a load-bearing idea, a topology, the hub shape, the workflow,
the guardrail/tooling stance — **update `build_deck.js` and `project_chart.html`, regenerate the
`.pptx`, and commit them together** with the change. Stale visuals mislead as confidently as stale
docs. See the root `AGENTS.md` and `METHODOLOGY.md` §2.7-2.8.
