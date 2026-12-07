# Pull Request Rules

### PR Title Format

```text
(#<issue-id>) <type>: <short-description>
```

Example:

```
(#38) feat: add album lightbox
```

### Rules

- Every Pull Request must reference exactly one GitHub Issue.
- The issue ID must match the current branch and commit messages.
- The PR type must match the branch type.
- Use the corresponding PR template based on the issue type.
- The PR title must follow the defined format.
- Include `Closes #<issue-id>` in the PR description to automatically close the issue after merging.
- All relevant checklist items must be completed before requesting review.
- Do not merge unrelated changes into the same Pull Request.
- Claude never merges Pull Requests. The user reviews and merges with **Squash and merge** (the only allowed method); the PR title becomes the squash commit title, so it must follow the PR title format.
- Do not merge without passing CI checks, when checks are configured.
- Breaking changes must be explicitly documented.

### Language

- Write the whole PR description in **Vietnamese**: every template heading, checklist item and explanation. Keep important English technical terms (for example `Root Cause`, `Acceptance Criteria`, `edge case`).
- Keep the **PR title** in English, using the title format above. The squash merge turns the PR title into the commit title on `develop`, and commit messages must follow `git-commit.md` (English, lowercase, imperative).
- Review comments and replies to reviewers are also written in Vietnamese.

### Review Guide

- Every template ends with a **Hướng dẫn review** section: the review steps specific to that change type.
- Keep that section in the PR description. Claude does not tick it; the reviewer ticks each step after checking it.
- Claude may add PR-specific review steps under it (for example, which file to read first, or which page to open after `npm run dev`).

### Template Selection

Use the corresponding template from:

`.github/PULL_REQUEST_TEMPLATE/`

| Type     | Template    |
| -------- | ----------- |
| feat     | feat.md     |
| fix      | fix.md      |
| docs     | docs.md     |
| style    | style.md    |
| refactor | refactor.md |
| perf     | perf.md     |
| test     | test.md     |
| build    | build.md    |
| ci       | ci.md       |
| chore    | chore.md    |
| revert   | revert.md   |
