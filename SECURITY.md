# Security policy

constellation-kit is primarily documentation, templates, skills, and generated visual assets, but
security-sensitive defects are still possible. Examples include instructions that could expose
secrets or private data, bypass an approval gate, cause an agent to take an unsafe external action,
or introduce executable content with an unexpected effect.

## Supported versions

Security fixes target the latest released `main` state in the public repository. Private
development work may be incomplete, and older public snapshots may not receive backports; update
to the newest public version before retesting a report.

## Report privately

Use GitHub's private vulnerability reporting page:

https://github.com/mubashirqasim/constellation-kit-for-agents/security/advisories/new

If private vulnerability reporting is unavailable, open a minimal public issue asking for a
private contact channel. Do not include vulnerability details, secrets, private project data, or a
working exploit in that issue.

Include the affected files or workflow, expected and actual behavior, impact, a minimal sanitized
reproduction, and any suggested mitigation. Reports are handled on a best-effort basis; the
maintainers will coordinate disclosure after the issue is understood and a safe response is ready.

## Out of scope

Problems in a project produced with the kit normally belong to that project's maintainers. Report
them here only when the portable method, template, or skill caused or materially amplified the
problem.
