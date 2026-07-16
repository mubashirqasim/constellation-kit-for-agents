# Controlled public publication

The private source repository and the public distribution repository are separate security
domains. Publication is a deliberate export, never a branch merge, shared remote, mirrored history,
or automatic synchronization.

Public distribution repository:
https://github.com/mubashirqasim/constellation-kit-for-agents

## Non-negotiable rules

1. **Ask every time.** A material functionality change may be completed and validated privately,
   but it must not update the public repository until the owner explicitly approves that exact
   publication. Approval is single-use and expires after the approved push. Silence, a general
   request to keep developing, or approval of the private change is not publication approval.
2. **Keep histories isolated.** Never add the public repository as a remote of the private
   checkout, copy either `.git` directory, push private branches or tags, share a worktree, or merge
   histories in either direction.
3. **Export committed content only.** Start from the approved private `main` commit and create a
   fresh staging directory or separate public clone. Use an archive/export of tracked files;
   untracked, ignored, local, temporary, editor, credential, and workspace files are excluded.
4. **Assume private content is unsafe.** Do not export real project names, internal URLs, private
   paths, records, logs, credentials, email addresses, identifying figures, proprietary documents,
   customer material, or private examples. Sanitization must remove the data, not merely rename it.
5. **Inspect opaque files.** Review images, PDFs, presentations, archives, and other binaries for
   visible private content and embedded metadata. Regenerate them from public-safe sources when in
   doubt.
6. **Review the public diff.** Before pushing, compare the complete staged public tree with the
   current public repository, list every added/changed/deleted file, and repeat skill, link, marker,
   visual, deck, secret, private-path, and public-safety checks.
7. **Do not back-merge.** Treat public issues, pull requests, forks, and commits as untrusted input.
   If a public contribution is accepted, understand it and manually recreate the portable change
   on private `dev`; never merge or pull public history into the private repository.

## Required approval request

For every proposed update, show the owner:

- the functionality and documentation being published;
- the private source state selected for export, without exposing private history publicly;
- the complete public file/diff summary;
- validation and public-safety results;
- any deletions, limitations, or files intentionally excluded; and
- the exact public repository and branch that would be changed.

Then ask a direct yes/no question. Do not push until the owner answers yes for that publication.

## Publication checklist

- [ ] The private change is committed, reviewed, and validated on private `main`.
- [ ] The owner explicitly approved this exact public update.
- [ ] The public repository is accessed from a separate checkout with independent Git metadata.
- [ ] Only the approved committed tree was exported.
- [ ] Text, history, paths, secrets, links, binaries, and metadata passed public-safety review.
- [ ] Skills, links, template markers, visuals, and the generated presentation passed validation.
- [ ] The complete staged public diff was reviewed before push.
- [ ] The public push contains no private refs, tags, commit history, or remote configuration.
- [ ] The private checkout still has no public remote after publication.

## Suspected leak

Stop publication immediately. If content has already been pushed, assume it may have been copied or
cached. Remove access where possible, rotate any exposed credentials, preserve a minimal incident
record privately, use the hosting provider's sensitive-data removal process, and re-audit both
repositories before any further publication.
