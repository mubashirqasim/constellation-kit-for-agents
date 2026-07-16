# Worked example - a simple analytical project (illustrative)

An illustrative reference for a **one-component repository**. No hub, no invented contracts, and
no constellation ceremony - just a precise root guide plus one scoped guide where the risk and
commands genuinely differ.

## The project

A small analytics application ingests approved extracts, builds a dashboard and a static report,
and publishes only after human review. One repository, one release lifecycle, one owner.

## The guidance shape

```text
analytics-project/
├── AGENTS.md             canonical project map and guardrails
├── CLAUDE.md             optional pointer to AGENTS.md
├── app/                  product code; no nested guide needed
├── data/                 approved inputs; private raw extracts ignored
├── reports/
├── scripts/
│   └── AGENTS.md         scoped build/verification and generated-artifact rules
└── .gitignore
```

The root `AGENTS.md` records:

- purpose, users, and what the repository owns/does not own;
- the authoritative cleaned input and the private raw-data boundary;
- exact local app, report-build, and fast verification commands;
- generated reports and the command that regenerates them;
- the approval gate for publishing or sending an output;
- the definition of done, including visual/report checks and living docs.

The `scripts/AGENTS.md` exists only because that scope has a distinct working directory,
environment limitations, generated outputs, and verification procedure. It specializes those
facts; the root guardrails still apply.

## Why there is no hub

The app, scripts, and report ship together. They are modules, not independently owned/deployed
components, and no machine-enforced interface crosses a lifecycle boundary. Calling each folder a
component would create routing and contract documentation without reducing ambiguity.

## What made it work

- **Reconnaissance found the real commands.** The guide cites manifests and CI instead of generic
  `npm test`/`python -m pytest` guesses.
- **Generated artifacts have lineage.** The source input and regeneration command are named, so an
  agent does not hand-edit a derived report.
- **Private data is described, not opened or copied.** Ignore rules and folder purpose are enough
  to document the boundary.
- **Approval is an operational rule.** Build and preview are allowed; publish/send requires owner
  approval each time.
