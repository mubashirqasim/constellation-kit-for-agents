# Worked example - a multi-repo publishing platform (illustrative)

An **illustrative** reference for the **multi-repo** topology - a fictional system used only to show
what "good" looks like. Three independent repos plus a docs hub, coupled by exactly **two**
contracts.

## The system

A research-note publishing platform: an automated pipeline scores a universe of items and publishes
a public site; a web-app is built on the same data; a heavier compute engine renders detailed PDF
reports on demand.

## Intake answers (abridged)

**A · Identity.** A public research publication plus a web-app built on its data. Users: public site
readers + web-app users (some admin-only tools). Hub: `platform_meta`.

**B · Topology & decomposition.** **Multi-repo** - the three parts ship on their own clocks (own
stack, own machine, own deploy cadence). Three components passed the lifecycle test:

| Repo | Role | Stack | Branch | Owns |
|------|------|-------|--------|------|
| `content_pipeline` | producer | analytics runtime + scripting | dev → main | scores items daily, writes/publishes the public site, owns the `item_scores` sync |
| `web_app` | consumer + orchestrator | Node + a relational DB | dev → main | the web-app modules; reads `item_scores`; queues report jobs; owns `db/schema.sql` |
| `report_engine` | engine | analytics runtime + a typesetting toolchain | main | report compute + PDF + the uploaded-document readers |
| `platform_meta` | hub | docs | main | the map, contracts, topology, routing |

**C · Contracts (the crux).** Exactly two - the whole reason the split is safe:

1. **`item_scores`** (`content_pipeline` → `web_app`). Interface: a shared DB table. Producer: the
   pipeline's sync job. Consumer: the app's data layer. **Owner: the app** (`db/schema.sql`).
   Enforcement: schema + a fixture fallback. Change protocol: edit `db/schema.sql` → edit the sync
   query → update the reader + a fixture row.
2. **Report jobs** (`web_app` ↔ `report_engine`). Interface: a `report_job`/`report_file` queue +
   a JSON output. Orchestrator: the app's worker (runs on the engine machine). Owner of the JSON
   shape: pinned by the app's contract test. Enforcement: that contract test. Output files
   encrypted at rest.

**Not shared (deliberately):** the scoring logic exists in *both* the pipeline and the engine as
**separate implementations** - not a shared library.

**D · Topology.** Two machines. (1) A 24/7 compute box - the **only place the analytics runtime
runs**; has all three repos; runs the pipeline (scheduler → agent), the sync, and the app's report
worker. (2) A managed web host - runs the Node app + DB. External services (generic): an OAuth
provider, a managed CMS host, a market-data API, a CDN.

**F · Sensitive data & guardrails.** User financial uploads are **encrypted at rest** and never
committed, with a retention policy. Stance: a publisher/tool, **not an adviser** - educational
framing, no fabricated figures. `.env` files git-ignored; keys only in each machine's runtime env.

**G · Conventions.** Plain hyphens, never em dashes. A zero-dependency test that runs with no DB.
Work on a dev/feature branch → merge to the deploy branch. Agents don't push unless asked.

## What made it work

- **Two contracts, and only two.** Every other file is private to its repo, so the parts evolve
  independently.
- **One owner per interface.** The app owns the DB schema; the app's test owns the report JSON
  shape. No ambiguity about who conforms to whom.
- **A Constellation block in every repo** meant an agent that opened `report_engine` by mistake
  could re-route to the app in one read.
- **The living-docs rule** kept the hub honest as new modules landed.

## The lesson folded back into the kit

The report-job contract is why the kit always asks **"how is a break caught?"** (the answer was a
dedicated contract test) and why the sensitive-data section is **load-bearing** in `INTAKE.md`.
