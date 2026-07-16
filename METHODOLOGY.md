# The constellation methodology

How to structure a multi-part software system so that any agent - or any future you - can open
any part of it and immediately know what it is, what it owns, what it must not touch, and where
to go next. Project-agnostic. The worked references are in `examples/`.

---

## 1. Use the smallest truthful shape

The guidance pattern applies to any project; the **hub-and-contract** architecture earns its keep
only when a system has two or more meaningful parts. Start by choosing one of three shapes:

- **Simple repo** - one meaningful component and lifecycle. Use one canonical root `AGENTS.md`,
  with a nested guide only for a genuinely distinct or risky scope. No hub.
- **Single-repo constellation** - two or more components share a remote and branch model but have
  useful domain/ownership boundaries. Use a root router, an `_meta/` hub, and scoped guides.
- **Multi-repo constellation** - components have genuinely independent lifecycles: different
  deploy cadence, owner, machine, or release clock. Use a docs-only sibling hub and one guide per
  repo.

**Do not** split a system just because it feels tidy. Every boundary creates an interface to
maintain. If two parts always change and ship together, they are one part. A good test: *could this
piece be developed, tested, and deployed on its own?* If not, do not give it an independent repo.

A one-part project does not need a hub. It still benefits from the kit's ownership, guardrail,
data/artifact, verification, and living-docs defaults through `templates/simple-repo/`.

### Two constellation topologies - both first-class

A "part" does **not** have to be its own git repo. Pick the topology by the same lifecycle test:

- **Multi-repo** - each component is an **independent git repo** with its own remote, deploy
  cadence, and often its own machine. The hub is a sibling repo, `<project>_meta`. Use when the
  parts genuinely ship on their own clocks. *(Reference: `examples/multi_repo.md`.)*
- **Single-repo** - one git repo, one remote, one branch model; the components are **top-level
  folders** and the hub is the `_meta/` folder. There is also a canonical root **`AGENTS.md`**
  (plus optional provider pointers) that routes into the folders. Use when the parts share a lifecycle and only a
  **domain wall** separates them (e.g. "the company" vs "the person"). *(Reference:
  `examples/single_repo.md`.)*

Everything below - roles, contracts, routing, the docs standard, guardrails - is **identical in
both topologies**. Only two things differ: whether components have their own remotes, and whether
there is a root entry file. Where this doc says "repo," read "component" for single-repo mode.

### Existing projects: document before you redesign

Applying the kit to an existing project is a reconnaissance and merge workflow, not permission to
restructure it. Read ambient instructions, git status, manifests, CI/deploy configuration, ignore
rules, architecture docs, and actual run/test commands before proposing guidance. Preserve useful
existing rules, identify stale/conflicting claims, and distinguish observed facts from inferences.

Adoption is **documentation-first**. Moving code, splitting repos, replacing instructions,
initializing git, changing remotes, or modifying deploy topology are separate owner decisions. Do
not open private user records simply to describe them; filenames, folder purpose, ignore rules, and
owner confirmation are usually sufficient.

---

## 2. The load-bearing ideas

Everything else is detail. Get these right:

### 2.1 Decompose by independent lifecycle

Name the parts by their **role**, not their technology. Common roles:

- **Producer** - generates data/artifacts others consume.
- **Consumer** - the user-facing surface or downstream reader.
- **Engine** - heavy/specialised compute invoked by others; otherwise standalone.
- **Worker / orchestrator** - queues and drives work across a boundary.
- **Library** - shared code pulled in as a dependency (a real coupling - use sparingly).
- **Hub** - docs only; the map. Every constellation has exactly one.

Roles are **stack-agnostic**: a constellation is expected to be **polyglot**. Build each part - and
each tool inside it - in whatever fits the job (R, Python, Bash, Docker, SQL, a compiled binary, a
notebook), and reach for whatever **compute** the work needs (a container, a scheduler, a
background job, a GPU box). The kit constrains only the *seams* between parts (the contracts) and a
few *outward-facing* actions (see the guardrails) - never how a part is built internally.

### 2.2 Contracts are the only cross-boundary coupling

For **every** pair of parts that must communicate, write the contract down explicitly. A
contract has four properties, always:

| Property | Question |
|----------|----------|
| **Interface** | *What* flows? A DB table, a queue, an HTTP API, a file/format, a shared schema. |
| **Direction** | Who **writes/produces**, who **reads/consumes**? |
| **Owner** | Exactly **one** side owns the schema/spec. The other conforms. |
| **Enforcement** | How does a break get *caught*? A contract test, a JSON schema, a typed client, CI. |

Then two rules:
- **Move the whole interface together.** A contract change includes the contract doc, owning
  schema/spec, producer, consumer, enforcement tests/fixtures, compatibility or migration path,
  and affected scoped guides in one change.
- **Name what is NOT shared.** The most dangerous coupling is the accidental one - two parts
  that *look* like they share an implementation but are deliberately separate. Say so out loud.

The number of contracts is the real complexity of your system. Keep it small. Everything not
in a contract is **private** to its repo and can change freely.

### 2.3 Routing: "which repo does this belong to?"

The hub's single most useful artifact is a **routing table**: rows of "I want to ... → go to
repo X, files Y". Include a short rule-of-thumb sentence. Rows that touch a contract are marked
**both** and link to the contract's change protocol. An agent that reads only the routing table
can already work correctly.

### 2.4 The docs standard is agent-neutral and scoped

- Every repo has one canonical **`AGENTS.md`**. Provider-specific files (`CLAUDE.md`, Copilot
  instructions, and similar) are optional entrypoints that point to it; they do not duplicate
  policy. This keeps the kit portable across coding agents.
- Each repo's primary guide **opens with a Constellation block**: *where am I, what I own, what
  I do NOT own (→ which sibling), and a link back to the hub.* This is what lets an agent that
  landed in the wrong repo re-route in seconds.
- Charts are **optional and human-facing**: a `project_chart.html` per repo and a
  `system_chart.html` in the hub. They are pictures for people - **not agent context**. An agent
  should never need to read an HTML chart to work; keep them out of the read-path.
- Add nested `AGENTS.md` only for a meaningful scope with different commands, ownership, data
  handling, or risks. The nearest guide specializes local work; root/hub guidance remains
  authoritative for shared guardrails, routing, topology, and cross-boundary contracts.

### 2.5 Progressive disclosure: `AGENTS.md` is the one-hop context

The hub's job is to answer the routing question in **one read**, then get out of the way. So:

- **`AGENTS.md` is the single dense summary.** Reading the root or nearest `AGENTS.md` is all an
  agent needs for ~90% of tasks: the map, the contracts in one breath, the common routing
  rows, the non-negotiable conventions, and the guardrails.
- **`docs/*` are detail, read on demand.** They must **not re-summarize the system** - they open
  with the detail (`DATA_CONTRACTS.md` = the precise interfaces; `TOPOLOGY.md` = the machines).
  Duplicating the map across five files is the main way a hub wastes tokens and drifts out of
  date. Say each fact **once**, in the right file, and point to it.
- **Scale the doc count to the system (lite vs full hub).** Start **lite**: `AGENTS.md`,
  `README.md`, `docs/DATA_CONTRACTS.md`, `docs/CONVENTIONS.md` (plus an optional provider pointer). Split a further doc out
  (`CONSTELLATION`, `TOPOLOGY`, `ROUTING`, `GLOSSARY`, `ROADMAP`) **only when it outgrows its
  inline summary in `AGENTS.md`** - typically past ~3 components or ~2 contracts, or when
  topology/vocabulary gets genuinely fiddly. A two-component system does not need seven hub docs.

### 2.6 Guardrails go at the top, not the bottom

For any system that touches **PII / financial / health / legal / regulated** data, the most
costly mistakes are the ones an agent makes before it has read far. So surface the hard rules
**first**:

- A short **guardrails block** (3-5 numbered rules) sits at the **top of the hub `AGENTS.md`** -
  right after the one-line purpose, **before** the map - and at the top of the single-repo root
  `AGENTS.md`. The full detail still lives in `CONVENTIONS.md`; the top block is the version an
  agent can't miss.
- Each repo's Constellation block carries the **one or two** guardrails most relevant to that
  repo inline (e.g. "never file automatically," "every figure traces to a source").
- Good guardrails are concrete and testable: *"never publish/push/file without explicit
  approval," "every figure traces to a source document - flag gaps, never guess," "compute, don't
  advise."* For non-sensitive projects, skip the block - don't manufacture ceremony.

### 2.7 Keep it true: living docs + memory

- **Living-docs rule - part of the definition of done.** A change is **not complete** until the
  docs it invalidated are fixed. After any *major* change (new component, contract change,
  topology change, new guardrail), update the matching hub doc **and** the affected `AGENTS.md` in
  the **same commit** as the change - never "later." Stale docs are worse than none; they mislead
  confidently. If a change touches a contract, the contract doc and both sides move together.
- **A quick self-check before you call a task done:** *does any statement in an `AGENTS.md`, a hub
  doc, or the routing table now read false?* If yes, fix it now. If a doc grew past its lite-hub
  inline summary, that's the moment to split the on-demand doc out (§2.5).
- **Memory:** per-project facts that aren't derivable from the code (why a choice was made, an
  external credential's location, current status) go in the agent's persistent memory, not just
  the docs. Docs describe the system; memory carries intent across sessions.

### 2.8 Name operational truth, not just architecture

The most useful project guides also answer the questions that repeatedly block real work:

- Which inputs are authoritative, which outputs are generated, and what command regenerates them?
- Which paths are private/local-only, ignored, retained, or safe to commit?
- What exact cheap command verifies a change, and what needs credentials or an external service?
- Which actions need approval: publish, deploy, file, email, delete, migrate, DNS, or secret change?
- What does "done" mean for this scope, including docs that must move with the change?

Record these facts near the scope where they apply. A generated artifact without a named source
and regeneration command will eventually be hand-edited; a consequential action without a named
approval gate will eventually be guessed.

---

## 3. The three anatomies

**Simple repo** (one component, no hub):

```
<ROOT>/
├── AGENTS.md                  canonical purpose, scope, commands, data/artifacts, done
├── CLAUDE.md                  optional provider pointer only
├── <product files>
└── <risky-or-distinct-scope>/
    └── AGENTS.md              optional local specialization
```

**Multi-repo** (each sibling is its own git repo):

```
<ROOT>/
├── <project>_meta/            THE HUB - docs only, no product code, its own repo
│   ├── AGENTS.md              THE ONE-HOP CONTEXT: purpose, guardrails, map, contracts, routing
│   ├── CLAUDE.md              optional provider pointer
│   ├── README.md              short human front door (folder tree + link table)
│   ├── docs/
│   │   ├── DATA_CONTRACTS.md  the N interfaces, precisely (owner + enforcement + protocol)
│   │   ├── CONVENTIONS.md     shared house style, git, secrets, guardrails detail
│   │   └── (CONSTELLATION · TOPOLOGY · ROUTING · GLOSSARY - add when they outgrow AGENTS.md)
│   ├── ROADMAP.md             system-level status (optional at small scale)
│   └── system_chart.html      optional picture for humans - not agent context
│
├── <repo-1>/                  a sibling (independent git repo, own remote)
│   ├── AGENTS.md              opens with a Constellation block
│   └── CLAUDE.md              optional provider pointer
├── <repo-2>/  ...
└── (ignore archived/scratch folders)
```

Siblings are **independent git repos, not submodules** - referenced by relative path
(`../sibling`). No build-time coupling; the only coupling is the contracts.

**Single-repo** (one repo, folders, one remote) - the hub is `_meta/` and the repo **root**
carries the entry files:

```
<ROOT>/                        ONE git repo, one remote, one branch model
├── AGENTS.md                  canonical root router: guardrails + "which folder?"
├── CLAUDE.md                  optional provider pointer
├── _meta/                     THE HUB - docs only (same contents as above)
│   ├── AGENTS.md · README.md · docs/ ...  (+ optional provider pointer)
├── <component-1>/             a folder, not a repo
│   ├── AGENTS.md               same docs standard, relative paths to ../_meta
├── <component-2>/  ...
└── .gitignore                 covers every component's secrets/data folders
```

The docs standard, contracts, routing and guardrails are **identical**; only the remotes and the
root entry file differ. Throughout the rest of this doc, "repo" means "component" in single-repo
mode, and the hub reference `../<project>_meta` becomes `../_meta` (token `{{HUB_DIR}}`).

---

## 4. The hub docs, one line each

`AGENTS.md` (always) carries the map + contracts-in-one-breath + common routing + conventions
summary + guardrails. The `docs/*` below are **detail**; the **Lite?** column marks the two that
always earn their keep - the rest are added on demand (§2.5).

| File | Answers | Lite? | Keep it |
|------|---------|-------|---------|
| `DATA_CONTRACTS.md` | How do parts connect, exactly? | **yes** | Precise. Owner + enforcement + change protocol per contract. |
| `CONVENTIONS.md` | What rules apply everywhere? | **yes** | Non-negotiables + the full guardrails detail. |
| `CONSTELLATION.md` | What is each part, and what does it own? | on demand | One section per repo. Add when the `AGENTS.md` table is too terse. |
| `TOPOLOGY.md` | Where does each part run; what triggers it; where are the secrets? | on demand | Concrete. Name machines and env vars. |
| `ROUTING.md` | Where does *this task* go? | on demand | Add the full table when the `AGENTS.md` routing rows overflow. |
| `GLOSSARY.md` | What does that word mean here? | on demand | Domain + system terms. |
| `ROADMAP.md` | What's built, parked, and pending go-live? | on demand | Honest. Update when a repo ships. |

---

## 5. Conventions worth defaulting on (steal these)

- **Docs standard** as in §2.4 - canonical `AGENTS.md`, optional provider pointers, scoped only
  when useful.
- **House style** for user-facing copy - pick it once, write it down (e.g. plain hyphens, no
  em dashes; "a tool, not an adviser").
- **Secrets & sensitive data**: `.env`/`.Renviron` git-ignored everywhere; user/regulated data
  **never committed** and **encrypted at rest** with a retention policy; keys live only in the
  runtime env of the machine that needs them. Elevate this section hard for any project that
  touches PII, financial, health, or legal data.
- **Git**: work on a dev/feature branch, merge to the deploy branch when stable; conventional
  commit messages; agents don't push without being asked.
- **Testing**: a fast, dependency-light check that runs with no external services; keep the
  **contract tests** green whenever an interface changes.
- **Inputs and artifacts**: name the source of truth, generated outputs, regeneration command,
  private/local-only paths, and retention. Generated copies are not hand-edited by default.
- **Approval gates**: state which outward/destructive actions require whose approval and the safe
  default when approval is absent.
- **Tooling & compute (build what the job needs)**: an agent delivering a constellation is
  **empowered to create tools** in any language (R, Python, Bash, Docker, SQL, …) and to **use the
  compute resources the work requires** (install packages, build/run containers, start background
  jobs, schedule tasks, drive a GPU). Two conditions keep this safe rather than chaotic: **(1)
  reproducible** - pin dependencies and capture the runtime (a `requirements.txt`/`renv.lock`, a
  `Dockerfile`, a documented command) so the next agent can rebuild it; **(2) recorded** - a new
  runtime, container, scheduler, or heavy job goes in `TOPOLOGY.md` (or the topology summary) per
  the living-docs rule. This freedom is about *building*; it does **not** loosen the guardrails on
  *outward-facing / destructive* actions (publishing, pushing, deleting, filing, touching regulated
  data), which still require approval.

---

## 6. How an agent uses all this (the payoff)

1. Land in any repo → read its root `AGENTS.md` (or a provider pointer to it) → the
   **Constellation block** tells it where it is and what it owns. (Single-repo: the root
   `AGENTS.md` routes into the folders.)
2. Task doesn't belong here? → the block, or the hub `AGENTS.md` routing rows (or `ROUTING.md` if
   the system grew one), points to the right repo.
3. Task crosses a boundary? → `DATA_CONTRACTS.md` gives the change protocol for both sides.
4. Need to run/deploy something? → `TOPOLOGY.md` if it exists, else the topology summary in
   `AGENTS.md`.
5. Finished a major change? → the **living-docs rule** updates the hub, so the next agent starts
   from a true map.

That loop is the whole point: **no matter how complex the system gets, the right context is one
hop away.**

---

## Changelog (what real projects taught the kit)

- **2026-07-01** - Initial extraction from a real multi-repo publishing system (3 repos + hub, two
  contracts: a shared DB table and an encrypted job queue - see `examples/multi_repo.md`). Seeded
  the intake, the hub and repo templates, and the `new-constellation` skill.
- **2026-07-04** - Learnings from a second, single-repo system (3 folders, 1 contract, regulated
  data - see `examples/single_repo.md`) folded back:
  - **Single-repo topology is now first-class** (§2, §3). That system was one git repo with
    component *folders* and a root `CLAUDE.md` - the kit had assumed independent repos. Added a
    `{{HUB_DIR}}` token, `templates/single-repo-root/`, and `examples/single_repo.md`.
  - **Guardrails-at-the-top** (§2.6). It elevated its hard rules above the map; the kit now surfaces
    a guardrails block at the top of the hub `AGENTS.md` and the root `CLAUDE.md` for sensitive
    domains, instead of burying them in `CONVENTIONS.md`.
  - **Progressive disclosure + lite/full hub** (§2.5, §4). Measuring the two real hubs showed
    `AGENTS.md` + 7 docs restating the same facts ~4× (one hub was **33 KB across 10 files**).
    `AGENTS.md` is now the one-hop context; `docs/*` are detail; small systems start with a ~12 KB
    **lite hub** (5 files) - a **~64% cut** on the agent read-path for that system - and split docs
    out only as they grow. Charts are explicitly human-only, out of the agent read-path.
  - **Polyglot tooling & compute made explicit** (§2.1, §5, CONVENTIONS template). Agents building
    a constellation are empowered to create tools in any language (R/Python/Bash/Docker/…) and use
    the compute the work needs - kept reproducible and recorded in `TOPOLOGY.md` - without loosening
    the guardrails on outward-facing/destructive actions.
  - **Visual overviews of the kit itself.** Added `project_chart.html` (a self-contained chart) and
    `presentation/build_deck.js` → `Constellation_Kit_Overview.pptx`, plus a root `CLAUDE.md`
    maintainer guide. The living-docs rule now explicitly covers these visuals: update the chart +
    deck on any material kit change, in the same commit.
- **2026-07-14** - Learnings across simple analytical repos, content/website operations,
  regulated-data monorepos, and a web/contracts/workers monorepo made the kit portable to any
  project:
  - Added the **simple repo** shape alongside single-repo and multi-repo constellations.
  - Made `AGENTS.md` canonical and agent-neutral; provider files are optional pointers.
  - Added a reconnaissance-first **existing project** path that merges guidance without moving
    code or silently changing architecture.
  - Added scoped-guide precedence, real run/verification commands, source/generated/private
    artifact rules, definitions of done, and explicit approval gates.
  - Strengthened contract changes to move the doc, owner/schema, producer, consumer, tests, and
    affected guides together.
  - Added the canonical `apply-constellation` skill and copy/paste README prompts for both existing
    and new projects.
- **2026-07-15** - Made the kit ready for open-source participation and clearer for agentic coders:
  - Added an MIT license, contribution and support guidance, a code of conduct, a security policy,
    and structured GitHub issue and pull request templates.
  - Added original README illustrations and described the kit as a connected project context
    network—a useful neural-network metaphor, explicitly not a claim that the kit trains or runs
    a machine-learning model.
  - Refreshed the overview chart and presentation language to match the connected-guidance story.
  - Simplified the private repository workflow: future development uses `dev`, reviewed changes
    merge into `main`, and any public launch will use a new sanitized repository rather than a
    dedicated release branch in this private repository.
- **2026-07-16** - Established the isolated public distribution workflow:
  - Published from a fresh, sanitized tree into a separate public repository with independent Git
    history and no shared remotes or worktrees.
  - Made every future private-to-public update explicitly owner-approved, single-use, fully
    revalidated, and blocked by default when approval is absent or ambiguous.
  - Required public contributions to be reviewed as untrusted input and manually recreated in the
    private source rather than merged across the repository boundary.
