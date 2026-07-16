# Intake - discover a new or existing project

Use this before generating or merging project guidance. For an **existing project**, inspect the
repository first and answer from evidence; ask the user only for facts that cannot be discovered
safely. For a **new project**, ask conversationally before scaffolding. Generic answers produce
generic docs; specific answers produce a map an agent can actually navigate. Skip nothing in
**A-C** and **F** - they are load-bearing. "None/N/A" is a valid answer.

The `apply-constellation` skill runs discovery and fills or merges the templates. You can also
write answers into a scratch file and hand them to any coding agent.

## 0 · Mode and reconnaissance

0. Is this a **new** project or an **existing** one? For an existing project, record before editing:
   - current `AGENTS.md` and provider instructions from root to nested scopes;
   - `git status`, repository/remotes, top-level tree, manifests, CI/deploy config, and ignore rules;
   - actual run/test/build commands and environmental limits;
   - existing architecture/runbooks and claims that appear stale or conflicting;
   - sensitive/private/generated paths inferred from names and ignore rules **without opening
     private user records**;
   - files to preserve, merge, or leave untouched. Applying the kit is documentation-first; code
     moves, repo splits, git initialization, remote changes, and deployment changes are separate.

> Placeholder tokens used in the templates: `{{PROJECT}}`, `{{PROJECT_PURPOSE}}`,
> `{{project_slug}}`, `{{HUB_REPO}}`, `{{HUB_DIR}}`, `{{ROOT_PATH}}`, `{{DATE}}`,
> `{{GUARDRAILS_BLOCK_OR_EMPTY}}`, and per-item tokens noted below. The generator replaces them.

---

## A · Identity  → CONSTELLATION, README, AGENTS

1. **Project name** and a **one-sentence purpose**. (`{{PROJECT}}`, `{{PROJECT_PURPOSE}}` - one line)
2. **Root folder path** on disk (e.g. `D:\Code\<project>` or `~/code/<project>`). (`{{ROOT_PATH}}`)
3. **Domain** and **who the users are** (internal-only? clients? public?).
4. What does **v1 "done"** look like - the smallest thing that's useful?
5. Preferred **hub name**. In **multi-repo** mode this is a sibling repo, default
   `{{project_slug}}_meta` (`{{HUB_REPO}}`); in **single-repo** mode it is the `_meta/` folder.
   `{{HUB_DIR}}` = the bare hub folder name (`<project>_meta` or `_meta`), referenced from a
   component as `../{{HUB_DIR}}`.

## B · Decomposition & topology  → CONSTELLATION, ROUTING

6. **Shape (decide first):** is this a **simple repo** (one meaningful component; root
   `AGENTS.md`, no hub), **one git repo with component folders** (single-repo -
   shared lifecycle, one remote, a domain wall between parts; hub is the `_meta/` folder + a root
   `AGENTS.md`) or **multiple independent repos** (multi-repo - parts ship on their own
   clocks, own remotes; hub is a fresh `{{HUB_REPO}}`)? Apply the lifecycle test; when in doubt,
   prefer simple, then single-repo (fewer moving parts) and split later. A hub is docs-only and
   exists only for the two constellation shapes.
7. What are the **natural components**? (Lifecycle test: separate stack / deploy cadence / machine
   / clean interface. If two always change together, they're one.)
8. **For each component**, give:
   - name / folder, **and git remote (multi-repo only** - single-repo has one remote for the whole
     repo, so leave blank),
   - **role**: producer · consumer · engine · worker · UI · library · hub,
   - stack / language,
   - branch model (multi-repo: per-repo, e.g. `dev → main`; single-repo: one shared model),
   - one-line "what it owns".
8a. What does each component or scope explicitly **not own**? Which sibling/root owns that work?
8b. Does any subfolder need its own scoped `AGENTS.md` because it has different commands, data,
    ownership, or risks? If not, keep guidance at root.

## C · Contracts (the crux)  → DATA_CONTRACTS, ROUTING

For **every pair** of components that must talk, answer 9-13. If there are zero contracts,
you probably have one project, not a constellation.

9. **What flows** across the boundary? (DB table · queue/topic · HTTP API · file/format ·
   shared schema · function call)
10. **Direction**: who **writes/produces**, who **reads/consumes**?
11. **Owner**: which single side owns the schema/spec? Where does it live (file/path)?
12. **Enforcement**: how is a break caught? (contract test · JSON schema · typed client · CI ·
    "nothing yet" - note the risk)
13. **Change protocol**: the ordered steps to change it safely (edit owner → edit other side →
    update producer + consumer + test/readers + contract doc + affected guides, and any migration).
14. What **looks shared but is deliberately separate** (parallel implementations, not a shared
    lib)? Name it so no one "DRYs" it by accident.

## D · Topology  → TOPOLOGY

15. What **machines / environments** exist? (dev laptop, a 24/7 server, a managed host, CI,
    cloud sandbox.)
16. **What runs where** - and is there an "only place X runs" (e.g. the only box with R / GPUs /
    a license)?
17. **Triggers / schedulers**: cron, Task Scheduler, webhooks, queue polling, on-demand.
18. **Deploy** per component: push a branch? pull-on-run? CI/CD? What restarts it?
18a. **Runtimes & compute**: which language runtimes / containers / heavy resources (Docker, R,
    Python, a GPU, a big-memory box) are available or needed? Anything an agent should build or
    provision? (The project is polyglot - agents may create tools in any language and use required
    compute; just capture new runtimes/containers here so they're reproducible and recorded.)
18b. What exact **fast verification command** works without production credentials? What fuller
     checks exist, and which cannot run locally or without private data/services?

## E · Inputs, outputs & services  → CONSTELLATION, TOPOLOGY

19. **External inputs**: data sources, third-party APIs, user uploads, files, feeds.
20. **External outputs**: published site, PDFs/reports, DB writes, notifications, exports.
21. **Third-party services** and **which need API keys** (and where the key lives).
21a. Which inputs are the **source of truth**? Which outputs are generated, committed/ignored, and
     what exact command regenerates them? Which paths are private/local-only, and what is retained?

## F · Sensitive data & guardrails  → top-of-`AGENTS.md` block, CONVENTIONS, DATA_CONTRACTS  *(elevate!)*

22. Does the system handle **PII / financial / health / legal / regulated** data? **What kinds?**
    If **yes**, the answers to 24 become the **guardrails block** (`{{GUARDRAILS_BLOCK_OR_EMPTY}}`)
    that sits at the **top** of the canonical root/hub `AGENTS.md`. If no,
    that block is omitted - don't manufacture ceremony.
23. **Protection**: encryption at rest / in transit, retention policy, who can see it, relevant
    **compliance regime** (e.g. GDPR, IRD/IRS, HIPAA).
24. **The 3-5 hard guardrails** - concrete, testable rules each repo and Claude must **NOT** cross
    (e.g. *never publish/delete/push/file without explicit approval*; *every figure traces to a
    source - flag gaps, never guess*; *compute, don't advise*; *never commit statements/PII*).
    These are surfaced at the top per Q22 and detailed in `CONVENTIONS.md`.
25. **Secrets**: where they live, the never-commit rule, `.env`/`.Renviron` ignored.
25a. **Approval gates:** which actions need explicit approval per action - publish, deploy, file,
     email, delete, destructive migration, DNS, secret changes, or sending data to third parties?
     What is the safe default without approval?

## G · Conventions  → CONVENTIONS

26. **House style** for user-facing copy (tone, hyphens vs em dashes, disclaimers).
27. **Git workflow**: branch model, commit style, who is allowed to push.
28. **Testing bar**: the fast check that runs with no external deps; the "green before ship"
    rule; contract tests.
29. **Naming**: folder/remote conventions, any name-vs-remote mismatches to record.
29a. **Definition of done:** for each meaningful scope, what must pass and which docs/artifacts must
     be regenerated or updated?

## H · Vocabulary & status  → GLOSSARY, ROADMAP

30. **Glossary**: domain terms + system nicknames an outsider wouldn't know.
31. **Status now**: what exists / runs today.
32. **Roadmap**: near-term next steps; **parked** items; any **go-live / provisioning** checklist.

---

### Minimum viable intake

If you're in a hurry, the smallest set that still yields useful guidance: **0, 1, 4, 6-8b, 9-11
(per contract), 18b, 21a, 22 (+24 if sensitive), 25a, 31**. Everything else can be filled in as
the project grows through the living-docs rule.

### Lite vs full hub

Simple repos have no hub. For constellations, default to a **lite hub** (`AGENTS.md`, `README.md`,
`docs/DATA_CONTRACTS.md`, `docs/CONVENTIONS.md`, plus optional provider pointer) when the system is small - roughly **≤3 components and ≤2 contracts**, no
fiddly topology. Generate the **full** set (adds `CONSTELLATION`, `TOPOLOGY`, `ROUTING`,
`GLOSSARY`, `ROADMAP`) for larger systems, or split those out later when a section outgrows its
inline summary in `AGENTS.md`. See `METHODOLOGY.md` §2.5.
