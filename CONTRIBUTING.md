# Contributing to constellation-kit

Thank you for helping make agentic coding safer, faster, and easier to navigate. Contributions can
improve the methodology, intake, templates, skills, examples, prompts, or visuals.

## Before you start

1. Read [`AGENTS.md`](AGENTS.md), the canonical maintainer guide.
2. Search [existing issues](https://github.com/mubashirqasim/constellation-kit-for-agents/issues) before
   opening a new one.
3. For a material methodology or template change, open an issue first so the project-wide effect
   can be discussed. Small corrections can go straight to a pull request.
4. Never include real client or project names, private paths, records, secrets, credentials,
   identifying figures, or proprietary material. Reduce examples to public-safe fictional cases.

By participating, you agree to follow the [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

## What makes a useful contribution

- A reproducible problem applying the kit to a new or existing project.
- A missing project shape, routing case, contract rule, or agent-safety guardrail.
- A clearer prompt, template, example, diagram, or piece of onboarding documentation.
- A portability fix that keeps `AGENTS.md` canonical and provider-specific files thin.

This repository is the toolkit, not a generated project. Do not add project-specific architecture
or use a contribution as a reason to redesign an existing adopter's system.

## Make the change

- Create a focused branch and keep unrelated edits out of the pull request.
- Preserve existing useful guidance and the smallest-truthful-shape principle.
- Keep templates generic. Template placeholders are intentional only under `templates/`.
- If a material idea changes, move every affected living-doc surface together: methodology,
  intake, README prompts, templates, skills, examples, `project_chart.html`, and the presentation
  as applicable.
- Add a dated entry to the `METHODOLOGY.md` changelog for a material change.

## Validate

Run the checks that apply to your change:

```text
python <skill-creator>/scripts/quick_validate.py skills/apply-constellation
python <skill-creator>/scripts/quick_validate.py skills/new-constellation
node presentation/build_deck.js
```

Also check links, unresolved markers, stale topology counts, provider-only claims, and accidental
private paths. Review generated visuals and the PowerPoint at normal viewing size. If a dependency
or platform limitation prevents a check, say exactly what was not run in the pull request.

## Open a pull request

Explain:

- the problem and intended user value;
- which project shapes or workflows are affected;
- the files and living-doc surfaces changed;
- the verification performed; and
- any limitations or follow-up work.

Maintainers may ask for a change to be split when review, public safety, or method portability is
easier to evaluate separately.

Public contributions are reviewed as untrusted input. They are never merged automatically into a
separate private source repository; an accepted portable change must be manually recreated and
validated there under its own approval process.
