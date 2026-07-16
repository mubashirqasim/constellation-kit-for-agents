---
name: new-constellation
description: >-
  Compatibility entrypoint for scaffolding a new project with constellation-kit. Use when a user
  asks for a new constellation, project hub, AGENTS.md project map, or multi-part project scaffold;
  the canonical new-and-existing workflow lives in the apply-constellation skill.
---

# New Constellation

Use the canonical procedure in `../apply-constellation/SKILL.md`, choosing the **new project** path.
Read that file completely, then read the kit's `METHODOLOGY.md`, `INTAKE.md`, and the closest
example it names. Preserve all confirmation, guardrail, validation, and no-push requirements.

Keep this compatibility entrypoint so existing `/new-constellation` installations continue to
work. Recommend `apply-constellation` for future installations because it also supports safe
retrofits of existing projects and simple one-component repositories.
