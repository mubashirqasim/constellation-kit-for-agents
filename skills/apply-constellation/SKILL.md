---
name: apply-constellation
description: >-
  Inspect, map, and document any new or existing software, data, research, content, or operational
  project with constellation-kit. Use when an agent needs to add or improve AGENTS.md guidance,
  retrofit a project without moving code, choose between a simple repo, single-repo constellation,
  or multi-repo constellation, define ownership and contracts, or scaffold a new project safely.
---

# Apply Constellation

Create the smallest truthful guidance layer that lets a new agent land anywhere in a project,
find the right scope, work safely, verify its changes, and keep the map current. The kit is
agent-neutral: `AGENTS.md` is canonical; provider-specific files are optional pointers.

Set `KIT_DIR` to the `constellation-kit` clone containing this file. Read:

- `KIT_DIR/METHODOLOGY.md` for the three project shapes and load-bearing rules.
- `KIT_DIR/INTAKE.md` for discovery questions.
- the closest worked example in `KIT_DIR/examples/`.

## 1. Choose the path

- **Existing project:** inspect before interviewing. Do not move code, split repos, replace
  instructions, initialize git, or change remotes merely to fit the kit.
- **New project:** interview before scaffolding. Do not invent architecture, contracts, security
  posture, or deployment facts.

Then choose the smallest shape that fits:

1. **Simple repo:** one lifecycle and one meaningful component. Generate a root `AGENTS.md` from
   `templates/simple-repo/`; no hub.
2. **Single-repo constellation:** two or more components share one remote/branch model but have
   useful domain or ownership boundaries. Generate a root guide, `_meta/`, and scoped guides.
3. **Multi-repo constellation:** components genuinely ship on independent clocks. Generate a
   docs-only sibling hub plus a guide in each repo.

Do not create a hub for a one-component project. Do not create a repo boundary when components
must always change and ship together.

## 2. Reconnoitre an existing project

Read without mutating:

1. Ambient instructions from root to target (`AGENTS.md`, provider shims, contribution docs).
2. `git status`, tracked/ignored files, top-level structure, manifests, CI, deploy config, and
   existing architecture/runbooks.
3. Actual run/test/build commands from manifests and CI, not memory.
4. Boundaries suggested by separate runtimes, deploys, owners, schedulers, schemas, APIs, queues,
   or generated handoffs.
5. Sensitive/private/generated paths by names and ignore rules. Do not open private user data just
   to document it.

Summarize what is observed versus inferred. Preserve useful existing guidance and note conflicts,
stale claims, unknowns, and files that would be merged rather than overwritten.

## 3. Complete the load-bearing intake

Use `INTAKE.md`, asking only for facts that cannot be discovered safely. Always settle:

- purpose, users, and useful definition of done;
- project shape and component ownership (`owns` and `does not own`);
- every cross-boundary contract: interface, direction, one owner, enforcement, and change protocol;
- sensitive data, generated/private artifacts, retention, and secrets;
- approval gates for publish, deploy, file, email, delete, migrate, DNS, or other outward actions;
- exact local verification commands and environmental limits.

For an existing project, ask the user to confirm the proposed map and planned file changes. For a
new project, confirm the shape, contracts, guardrails, and lite/full hub before writing. Leave
`TODO(intake)` for unknown facts.

## 4. Generate or merge

- **Simple repo:** use `templates/simple-repo/`. Add `templates/scoped/AGENTS.md.tmpl` only where a
  large or risky subfolder needs local rules.
- **Single-repo constellation:** use `templates/single-repo-root/`, `templates/hub/`, and
  `templates/repo/` for component folders.
- **Multi-repo constellation:** use `templates/hub/` and `templates/repo/` for sibling repos.

Generate `AGENTS.md` first. Add `CLAUDE.md` or another provider-specific file only when that tool
needs an entrypoint; keep it a short pointer to `AGENTS.md` and never duplicate policy in it.

For existing files, merge unique facts in place. Respect nearest-scope precedence: a nested
`AGENTS.md` may specialize local commands and conventions, while root/hub guidance owns shared
guardrails, topology, routing, and cross-boundary contracts. Do not silently weaken an existing
rule.

Use a lite hub by default: `AGENTS.md`, `README.md`, `docs/DATA_CONTRACTS.md`, and
`docs/CONVENTIONS.md`. Add topology, routing, glossary, roadmap, or charts only when the inline
summary no longer stays scannable.

## 5. Preserve change safety

- Existing adoption is documentation-first. Architecture moves are separate decisions requiring
  explicit approval.
- Never inspect, copy, commit, upload, or summarize secrets or private user records.
- Do not create remotes, push, deploy, publish, file, email, delete, or run destructive migrations
  unless the user explicitly authorizes that action.
- A contract change moves the contract doc, owning schema/spec, producer, consumer, enforcement
  tests, and affected scoped guides together.
- Generated artifacts have a named source of truth and regeneration command; do not hand-edit a
  generated copy unless the project explicitly says to.

## 6. Verify and close

1. Search generated/edited files for unresolved `{{...}}`, `<!-- KIT:... -->`, broken hub links,
   and stale provider references.
2. Confirm every component has purpose, ownership, exclusions, run/verify commands, data/artifact
   rules, and a definition of done appropriate to its scope.
3. Confirm every contract names owner, producer, consumer, enforcement, and the full change set.
4. Run the project's cheapest relevant checks. Report commands not run and why.
5. Show the resulting map and files changed. Do not commit or push unless asked.

Close with an onboarding prompt: "Read the root `AGENTS.md`, follow the nearest scoped guide, open
hub details only for cross-boundary work, and summarize the map, guardrails, and contracts before
changing code."
