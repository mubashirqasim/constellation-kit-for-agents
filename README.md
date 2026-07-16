# constellation-kit

[![License: MIT](https://img.shields.io/badge/license-MIT-58A6FF.svg)](LICENSE)
[![Contributions welcome](https://img.shields.io/badge/contributions-welcome-3FB950.svg)](CONTRIBUTING.md)
[![Report an issue](https://img.shields.io/badge/issues-report-D2A8FF.svg)](https://github.com/mubashirqasim/constellation-kit-for-agents/issues/new/choose)

![A luminous constellation routes an agent across simple, single-repo, and multi-repo project shapes.](assets/constellation-kit-hero.webp)

**The connected guidance layer for agentic coding.** constellation-kit makes **any project**
navigable: a simple repository, a monorepo with several components, or a system spread across
independent repositories.

Think of it as the **neural network of your projects**: a living context network that helps coding
agents find the right scope, contract, guardrail, command, and source of truth in one hop. That is
a metaphor, not a machine-learning claim—the kit does not train or run a model. More literally, it
is a shared project nervous system made from portable Markdown guidance.

Public repository: **https://github.com/mubashirqasim/constellation-kit-for-agents**

The kit adds a small guidance layer around the project you actually have. It does not require a
framework, language, hosting provider, or AI vendor, and applying it to an existing project does
not imply moving code or changing architecture.

## Why agentic coders get leverage

- **Less context hunting.** The nearest `AGENTS.md` explains where the agent is, what belongs
  there, what does not, and where to go next.
- **Safer autonomy.** Guardrails, approval gates, private-data boundaries, and real verification
  commands appear before the work begins.
- **Reliable cross-project changes.** Every contract names its owner, direction, enforcement, and
  atomic change protocol.
- **Durable project memory.** Living-docs rules keep the map synchronized with the system instead
  of relying on one agent's chat history.
- **No platform lock-in.** The method is Markdown-first, agent-neutral, and works with new or
  existing projects.

## What you get

1. **[`METHODOLOGY.md`](METHODOLOGY.md)** - the project-agnostic pattern and the three supported
   shapes.
2. **[`INTAKE.md`](INTAKE.md)** - a discovery interview for new projects and a reconnaissance
   checklist for existing ones.
3. **[`templates/`](templates/)** - templates for a simple repo, scoped folders, a single-repo
   constellation, and a multi-repo hub.
4. **[`skills/apply-constellation`](skills/apply-constellation/SKILL.md)** - the canonical workflow
   for a skill-capable coding agent. The older `new-constellation` skill remains as a compatible
   new-project entrypoint.

`AGENTS.md` is always the canonical, agent-neutral guide. `CLAUDE.md`, Copilot instructions, or
other provider files are optional short pointers - never parallel copies of project policy.

## The three project shapes

| Shape | Use when | Guidance layer |
|-------|----------|----------------|
| **Simple repo** | One meaningful component and one lifecycle | Root `AGENTS.md`; optional scoped guides |
| **Single-repo constellation** | Several components share one remote/branch model | Root guide + `_meta/` hub + scoped component guides |
| **Multi-repo constellation** | Components genuinely deploy or evolve on independent clocks | Docs-only sibling hub + one guide per repo |

Choose the smallest shape that tells the truth. A one-component repo does not need a hub, and two
folders that must always change and ship together do not need a contract boundary.

## Use with any coding agent

Clone the kit, or give your agent the GitHub URL, then paste one of the prompts below. No runtime or
CLI is required; the templates are Markdown. A skill-capable agent can instead install or read
[`skills/apply-constellation/SKILL.md`](skills/apply-constellation/SKILL.md).

```bash
git clone https://github.com/mubashirqasim/constellation-kit-for-agents.git
```

### Prompt: apply constellation-kit to an existing project

Copy this into Codex, Claude Code, Cursor, Copilot, or another repository-aware coding agent:

```text
Apply constellation-kit to this existing project.

Kit: https://github.com/mubashirqasim/constellation-kit-for-agents
Local kit path, if already cloned: <path-or-omit>
Project root: <path-or-current-directory>

Read the kit's METHODOLOGY.md, INTAKE.md, and skills/apply-constellation/SKILL.md. Then:

1. Reconnoitre before editing: read existing AGENTS.md/provider instructions from root to nested
   scopes; inspect git status, the top-level tree, manifests, CI/deploy config, ignore rules,
   architecture docs, and actual run/test/build commands. Do not open private user data merely to
   document it.
2. Classify the project as a simple repo, single-repo constellation, or multi-repo constellation
   using the lifecycle test. Prefer the smallest truthful shape.
3. Map purpose, components, ownership and exclusions, cross-boundary contracts, source-of-truth
   inputs, generated/private artifacts, secrets, approval gates, topology, and verification.
   Separate observed facts from inferences and leave TODO(intake) for unknowns.
4. Show me the proposed map and exact files to create/merge before writing. Preserve useful
   existing instructions. Do not move code, split repos, initialize git, change remotes, deploy,
   publish, commit, or push unless I explicitly approve that separate action.
5. After confirmation, create or update the smallest useful AGENTS.md-first guidance layer.
   Provider-specific files must be short pointers. The nearest scoped AGENTS.md may specialize
   local rules; root/hub guidance owns shared guardrails and cross-boundary contracts.
6. Verify links, unresolved template markers, ownership/routing consistency, documented commands,
   and contract completeness. Run the cheapest relevant project checks and report anything not run.

A contract change must move its contract doc, owning schema/spec, producer, consumer, enforcement
tests, and affected guides together. A change is not done while its documentation is false.
```

### Prompt: start a new project with constellation-kit

```text
Set up this new project with constellation-kit.

Kit: https://github.com/mubashirqasim/constellation-kit-for-agents
Local kit path, if already cloned: <path-or-omit>
Project root: <path-or-current-directory>
Initial idea: <one or two sentences>

Read the kit's METHODOLOGY.md, INTAKE.md, and skills/apply-constellation/SKILL.md. Interview me in
small batches. Establish purpose and users, the useful v1, simple vs single-repo vs multi-repo
shape, component ownership and exclusions, every cross-boundary contract and its enforcement,
sensitive/private/generated data, secrets, approval gates, environments, and exact verification.

Apply the lifecycle test and push back on over-splitting. Prefer a simple repo for one component and
a single repo when components share a lifecycle. Use a lite hub unless complexity earns more docs.
Play back the proposed structure, contracts, guardrails, and files for my confirmation before
writing. Do not invent unknown facts; use TODO(intake). Do not create remotes, deploy, publish,
commit, or push without explicit approval.

After confirmation, generate canonical AGENTS.md guidance from the smallest fitting templates.
Add provider-specific instruction files only as short pointers. Verify that no template markers
remain, all links resolve, every contract has one owner and an enforcement path, and the documented
run/test commands are real.
```

## What the workflow captures

![Four stages of applying constellation-kit: discover, choose the truthful shape, place guidance, and verify the connected map.](assets/apply-constellation-workflow.webp)

- Purpose, users, useful v1, and a definition of done.
- Clear `owns` / `does not own` boundaries and intent-based routing.
- Contracts with an interface, direction, one owner, enforcement, and an atomic change protocol.
- Exact run and verification commands, including environment limitations.
- Source-of-truth inputs, generated outputs and regeneration commands, private/local-only paths,
  secrets, retention, and approval gates.
- A living-docs rule: guidance changes in the same change that makes it false.

For existing projects, adoption is **documentation-first**. The agent inventories and proposes;
architecture moves remain separate owner decisions.

## Templates

```text
templates/
├── simple-repo/        root AGENTS.md + optional provider pointer
├── scoped/             nested AGENTS.md for a meaningful/risky folder
├── single-repo-root/   root router for a monorepo constellation
├── hub/                docs-only system hub (lite by default; full on demand)
└── repo/               component/repository guidance linked to a hub
```

Templates use `{{PLACEHOLDER}}` tokens and `<!-- KIT:... -->` generation markers. Finished project
guidance must contain neither.

## Worked references

- [`examples/simple_repo.md`](examples/simple_repo.md) - one component, real verification,
  generated/private artifact rules, no hub.
- [`examples/single_repo.md`](examples/single_repo.md) - shared lifecycle, domain wall, one
  contract, guardrails first.
- [`examples/multi_repo.md`](examples/multi_repo.md) - independent lifecycles, two explicit
  contracts, docs-only hub.

## Install the skill (optional)

Install `skills/apply-constellation/` using your agent's normal skill mechanism, or ask the agent:

> Install the `apply-constellation` skill from my constellation-kit clone at
> `<path-to-constellation-kit>`.

The skill points back to the clone, so `git pull` updates its methodology and templates. The
compatibility `new-constellation` skill delegates to the same workflow's new-project path.

## Open source and community

constellation-kit is released under the [MIT License](LICENSE). You can use, copy, modify, and
redistribute it under those terms.

- **Found a problem or have an idea?** [Choose an issue template](https://github.com/mubashirqasim/constellation-kit-for-agents/issues/new/choose).
- **Want to improve the kit?** Read [CONTRIBUTING.md](CONTRIBUTING.md) and open a pull request.
- **Need help applying it?** See [SUPPORT.md](SUPPORT.md).
- **Found a security-sensitive problem?** Follow [SECURITY.md](SECURITY.md) and do not disclose
  private project details in a public issue.
- **Joining the community?** Participation is covered by the [Code of Conduct](CODE_OF_CONDUCT.md).

Contributions should improve the portable method without importing real client names, private
paths, records, secrets, or identifying figures. Sanitized examples and reproducible evidence are
welcome.

## Maintaining the kit

Every real project should make the kit wiser without leaking private names, paths, figures, or
records. On a material change, update the affected prose, templates, skill, `project_chart.html`,
and `presentation/build_deck.js`; regenerate the PowerPoint; add a dated methodology changelog
entry; and validate that the public-facing tree contains no project-private data.

Private development happens on `dev`, with reviewed and validated changes merged into private
`main`. Public updates are separate, sanitized snapshots and require explicit owner approval every
time; they never copy or merge private Git history. See [`PUBLICATION.md`](PUBLICATION.md) for the
mandatory isolation procedure and [`AGENTS.md`](AGENTS.md) for the maintainer checklist.
