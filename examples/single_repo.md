# Worked example - a single-repo two-entity reconciliation (illustrative)

An **illustrative** reference for the **single-repo** topology, the **lite hub**, and a
**guardrails-first** posture - a fictional system used only to show what "good" looks like. One git
repo with three folders and exactly **one** contract.

## The system

A reconciliation system that separates an **organization's** filings from an **individual's**, so a
cost the organization already reimbursed is never *also* taken as a personal deduction, and money
the organization paid the individual is captured as personal income. Handles regulated financial +
PII data.

## Intake answers (abridged)

**A · Identity.** A personal filing-preparation system that isolates what an organization has filed
and claimed, then computes and prepares the individual's own return. Users: the owner (internal, one
person). Hub: the `_meta/` folder.

**B · Topology & decomposition.** **Single-repo** - the parts share one lifecycle (one machine, one
owner, no independent deploy) and are separated only by a **domain wall** (the organization vs the
individual). So: one repo, one remote, one `dev → main` branch model, components as folders.

| Component | Folder | Role | What it owns |
|-----------|--------|------|--------------|
| Organization | `org_entity` | producer / source-of-truth | what the organization filed, claimed/reimbursed, and paid the individual |
| Individual | `personal_entity` | consumer / engine | personal income & deductions, the reconciliation read, the individual's return |
| Hub | `_meta` | hub (docs only) | the map, the one contract, routing, conventions |

Plus a canonical root **`AGENTS.md`** carrying the guardrails and a "which folder?" mini-routing;
an optional `CLAUDE.md` is only a pointer.

**C · Contract (the crux).** Exactly **one** - the organization/individual bridge:

1. **Reconciliation export** (`org_entity` → `personal_entity`). Interface: a **file**
   (`org_entity/exports/reconciliation.csv`) on local disk. **Owner: `org_entity`**
   (`exports/SCHEMA.md`). Enforcement: a **reconciliation check** - the export validates against
   `SCHEMA.md`, and no line item is both an organization claim and a personal deduction
   (`TODO(intake)`: the check isn't written yet). The file holds real figures → **git-ignored**;
   only `SCHEMA.md` (no data) is committed.

**Not shared (deliberately):** statement parsing + expense categorisation exist in *both* folders
but classify against **different rulebooks** (organization vs individual deductibility) - separate
implementations, not a shared library.

**F · Guardrails (elevated to the top).** Regulated financial + PII data. Four hard rules sit at the
**top** of the hub `AGENTS.md` **and** the root `AGENTS.md`, before the map: (1) never file/submit a
return automatically - prepare/compute only; (2) every figure traces to a source document - flag
gaps, never guess; (3) never commit statements/PII; (4) a tool, not an adviser. Encryption at rest;
retain records per the applicable record-keeping rule; a GDPR/HIPAA-style regime.

**Hub size.** **Lite** is the right call at this scale: `AGENTS.md`, `README.md`,
`docs/DATA_CONTRACTS.md`, `docs/CONVENTIONS.md` (plus optional provider pointer). The on-demand docs
(`CONSTELLATION`/`TOPOLOGY`/`ROUTING`/`GLOSSARY`) are split out only if they outgrow their inline
summary in `AGENTS.md`.

## What made it work

- **Single-repo fit the lifecycle.** Nothing here ships on its own clock, so paying for separate
  repos + remotes would have been pure overhead. One repo, a domain wall, one contract.
- **Guardrails first.** In a domain where the costly mistakes happen early (filing, guessing a
  figure), putting the hard rules above the map meant an agent couldn't miss them.
- **One owner, one contract.** `org_entity` owns `SCHEMA.md`; `personal_entity` only reads. The
  "who conforms to whom" question never comes up.
- **A root entry file.** Opening the repo root still routed correctly because the canonical root
  `AGENTS.md` carries the guardrails + "which folder?".

## The lessons folded back into the kit

This shape is why the kit now treats **single-repo as first-class** (topology token `{{HUB_DIR}}`,
a `single-repo-root/` template), surfaces a **guardrails block at the top** for sensitive domains,
and follows **progressive disclosure** with a **lite hub** default - see `METHODOLOGY.md` §2.5-2.6.
