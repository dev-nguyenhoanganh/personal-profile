# Git Workflow

Follow this workflow when working on a GitHub Issue:

1. **Identify the GitHub Issue**
   - Find and verify the relevant GitHub Issue.
   - Confirm its Issue ID, type, requirements, and acceptance criteria.
   - Never guess or invent an Issue ID.

2. **Create a Git Branch**
   - Check the current repository state and existing branches.
   - Create a new branch using the Branch Rules.
   - Ensure the branch type and Issue ID match the GitHub Issue.
   - Do not create duplicate branches if an appropriate branch already exists.

3. **Implement Changes**
   - Implement only the changes associated with the specified Issue.
   - Follow the issue requirements and acceptance criteria.
   - Follow the repository's existing coding conventions and architecture.
   - Do not introduce unrelated changes.

4. **Create Git Commits**
   - Create commits using the Commit Rules.
   - Every commit must reference the same Issue ID as the current branch.
   - Keep each commit focused on one logical change.
   - Do not commit secrets, credentials, or prohibited local files.

5. **Verify Changes**
   - Review the Git diff before pushing.
   - Run relevant tests, linting, and build checks.
   - Verify that all acceptance criteria are satisfied.
   - If the change affects the UI, go through the self-review checklist in `visual-design.md` and fix what fails before showing it to the user.
   - Verify that commit messages follow the required format.
   - Ensure no unrelated or prohibited files are included.

6. **Push the Branch**
   - Push the working branch to the remote repository.
   - Never push directly to protected branches such as `main` or `develop`, unless explicitly authorized.

7. **Create a Pull Request**
   - Create a Pull Request targeting `develop` (the repository's working branch).
   - Use the PR title format defined in the Pull Request Rules.
   - Select the corresponding PR template based on the GitHub Issue type.
   - Complete all relevant sections and checklist items in the template.
   - Include `Closes #<issue-id>` in the PR description.
   - If the change affects the UI, take before/after screenshots (desktop and mobile) and attach them to the PR as described in `pull-request.md` (**Ảnh giao diện**). Never commit screenshots to the repo.
   - Ensure the PR Issue ID and type match the branch and commits.

8. **Hand Off for Review (the implementer stops here)**
   - Report the PR URL to the user and summarize what changed and what was not verified.
   - Address review comments by pushing new commits to the same branch.
   - The implementer agent never merges its own Pull Request. Review and merge belong to the reviewer agent (see `agent-roles.md`) or the user.

9. **Review and Merge (reviewer agent or user)**
   - The reviewer agent reviews open PRs into `develop` on a schedule and merges the ones that pass, with **Squash and merge**, under the conditions in `agent-roles.md`. The user can still review and merge by hand.
   - Before that, the security reviewer agent checks every open PR and comments `Security review: PASS <sha>` or `BLOCK <sha>`. The reviewer agent does not merge a PR without a `PASS` for its latest commit.
   - Feature, fix and other issue PRs target `develop` and are merged with **Squash and merge**.
   - A release is a PR from `develop` to `main`. Merge it with **Create a merge commit** (not squash), so `develop` and `main` keep a shared history.
   - Releases are done by the reviewer agent on its own after merging into `develop` (see `agent-roles.md`): it opens or reuses the release PR, merges it only after CodeQL passes, watches the Deploy to Firebase Hosting workflow, and closes the release issue by hand. The user can still release by hand.
   - The merge counts as the approval: `gh` runs under the user's own account, so PRs opened by Claude are authored by the user, and GitHub does not allow authors to approve their own PRs. The ruleset therefore requires a PR with 0 approvals.
   - Before merging, check that the squash commit title follows the commit format `(#<issue-id>) <type>: <message>`.
   - After merging, verify that the associated GitHub Issue is closed.

### Branches and deploy

| Branch | Role |
|---|---|
| `develop` | Main working branch. Merging into it deploys to GitHub Pages (`deploy-pages.yml`). |
| `main` | Release branch. Pushing to it deploys to Firebase Hosting (`deploy-firebase.yml`). |

### Ruleset for `develop` and `main`

| Rule | Effect |
|---|---|
| Require a pull request (0 approvals) | Every change reaches `develop` or `main` via a PR |
| Block force pushes / deletion | History cannot be rewritten; the branch cannot be removed |
| Require code scanning (CodeQL) | A PR cannot merge while CodeQL reports errors or high-severity security alerts |
| Require signed commits | Commits on `develop` and `main` must be signed (GitHub signs squash and merge commits made in the UI) |

## Example

Issue: `#38 - Add album lightbox`

### 1. Create Branch

```bash
git checkout -b feat/38-add-album-lightbox
```

### 2. Implement Changes and Commit

```bash
# Implement changes...

git add .
git commit -m "(#38) feat: add album lightbox"
```

### 3. Push Branch

```bash
git push -u origin feat/38-add-album-lightbox
```

### 4. Create Pull Request

PR title:

```text
(#38) feat: add album lightbox
```

PR description:

```text
Closes #38
```

PR template:

```text
.github/PULL_REQUEST_TEMPLATE/feat.md
```

### 5. Review and Merge

Implementer agent:

- Complete the PR checklist.
- Ensure CI checks pass, if any are configured.
- Report the PR URL to the user and stop.

Reviewer agent (or the user):

- Review the Pull Request.
- Merge with **Squash and merge**, keeping the title `(#38) feat: add album lightbox`.
- Verify that Issue #38 is closed.

## Important Restrictions

- Never create a branch, commit, or Pull Request without a valid GitHub Issue ID.
- Never invent Issue IDs or modify existing issue references.
- Never work on multiple unrelated Issues in the same branch unless explicitly authorized.
- Never commit directly to protected branches such as `main` or `develop` unless explicitly authorized.
- Always follow the repository's existing branching and merging strategy.
- Always use the correct PR template based on the Issue type.
- Never create a Pull Request before verifying the implementation and relevant checks.
- Only the reviewer agent (under the conditions in `agent-roles.md`) or the user merges a Pull Request into `develop`, using Squash and merge. An agent never merges its own PR. Only the reviewer agent (or the user) merges the release PR from `develop` into `main`, with a merge commit.
- Ask for clarification whenever the Issue, scope, target branch, or intended changes are ambiguous.
- Do not perform destructive Git operations such as `reset --hard`, force push, or branch deletion without explicit authorization.