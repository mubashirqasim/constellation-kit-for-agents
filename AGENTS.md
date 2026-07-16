# constellation-kit - maintainer guide

This repository is the toolkit, not a project produced by it. Use
`skills/apply-constellation/SKILL.md` to map a new or existing project; edit this repository only
to improve the portable method, templates, prompts, skills, examples, or visuals.

This `AGENTS.md` is the canonical guide. Provider-specific files point here.

## Map

- `README.md` - front door and copy/paste prompts for existing and new projects.
- `PUBLICATION.md` - mandatory private/public isolation and approval-gated publication procedure.
- `METHODOLOGY.md` - load-bearing ideas, three project shapes, and changelog.
- `INTAKE.md` - reconnaissance and interview questions.
- `templates/` - simple repo, scoped guide, single-repo root, hub, and component templates.
- `skills/apply-constellation/` - canonical new/existing workflow.
- `skills/new-constellation/` - compatibility entrypoint for the new-project path.
- `examples/` - illustrative simple, single-repo, and multi-repo references.
- `assets/` - optimized public-facing README illustrations.
- `project_chart.html` - human-facing visual overview.
- `presentation/` - overview deck source and generated PowerPoint.
- `LICENSE`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, and `SUPPORT.md` - open-source
  terms and community guidance.
- `.github/` - issue forms and pull request guidance.

## Guardrails

1. Keep the kit project-agnostic and public-safe: no real project names, paths, figures, records,
   secrets, or private data in examples or templates.
2. Do not make architecture changes while merely applying the kit to an existing project; the
   default is reconnaissance and documentation merge.
3. Keep `AGENTS.md` canonical and provider files thin. Do not duplicate rules across entrypoints.
4. Do not publish, synchronize to a public repository, or change visibility without explicit,
   single-use owner approval for that exact publication.

## Living-docs rule

A material change is complete only when all affected surfaces move together:

1. Update methodology, intake, README prompts, templates, skills, and examples as applicable.
2. Update `project_chart.html` and `presentation/build_deck.js`; regenerate the PowerPoint.
3. Add a dated bullet to the methodology changelog.
4. Validate skills, unresolved template markers, links, visuals, deck layout, and public safety.

## Verify

```text
python <skill-creator>/scripts/quick_validate.py skills/apply-constellation
python <skill-creator>/scripts/quick_validate.py skills/new-constellation
node presentation/build_deck.js
```

Also search finished docs for stale topology counts, Claude-only claims, and accidental private
paths. Template placeholders are intentional inside `templates/`; generated project guidance must
not retain them.

## Repository isolation and controlled publication

- The private source workflow uses `dev` for ongoing development and merges reviewed, validated
  changes into `main`.
- Treat the private source repository and the public distribution repository as separate security
  domains. Never add the public repository as a remote of the private checkout, share a worktree,
  copy `.git`, push private refs/tags, or merge either repository's history into the other.
- Publish only from a fresh export of the approved, committed private `main` tree into a separate
  checkout. Untracked, ignored, local, and workspace files are never part of an export.
- Follow `PUBLICATION.md` and repeat all validation, content scans, binary/metadata inspection, and
  public diff review before every publication.
- A material functionality change in the private kit does **not** authorize a public update. Stop
  after private validation, show the owner the proposed public scope, and ask explicitly whether to
  update the public repository. Approval is single-use; no reply or ambiguous approval means do not
  publish.
- Do not merge public contributions back into the private repository. Review them as untrusted
  input and manually recreate any accepted portable change on private `dev`.
