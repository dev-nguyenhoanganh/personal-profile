# Git Branch Rules

### Format

```text
<type>/<issue-id>-<short-description>
```

Examples:

```text
feat/38-add-album-lightbox
fix/42-correct-login-validation
docs/51-update-readme
refactor/60-extract-auth-hook
```

### Types

| Type | Ý nghĩa |
|---|---|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation changes |
| `style` | Code formatting changes |
| `refactor` | Code refactoring |
| `perf` | Performance improvements |
| `test` | Add or update tests |
| `build` | Build system or dependency changes |
| `ci` | CI/CD changes |
| `chore` | Maintenance tasks |
| `revert` | Revert previous changes |

### Rules

- Every branch must be associated with exactly one GitHub Issue.
- Always use the actual GitHub Issue ID. Never invent or guess an issue ID.
- If the issue ID is missing or unclear, ask the user before creating the branch.
- The branch type must reflect the primary purpose of the issue.
- The branch description must be written in English, lowercase, and use kebab-case.
- Keep the description short and meaningful.
- Do not use spaces, special characters, or `#` in branch names.
- Use one branch per issue. If multiple issues are involved, create separate branches unless the user explicitly requests otherwise.
- Do not create branches directly from `main` or `develop` without considering the repository's existing branching strategy.
