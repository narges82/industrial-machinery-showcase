# Git Flow & Commit Standards

This repository follows a strict, team-ready **Git Flow** workflow with **atomic commits**, **Conventional Commits**, and **Pull Request quality gates**.

## 1. Branch Model

| Branch | Purpose | Branches From | Merges Into | Direct Pushes |
| :--- | :--- | :--- | :--- | :--- |
| `main` | Production-ready releases only. Every commit is tagged (`vX.Y.Z`). | — | — | Forbidden |
| `develop` | Integration branch for the next release. Must always stay green and deployable to staging. | `main` | `main` (via `release/*`) | Forbidden after bootstrap |
| `feat/<scope>-<slug>` | New feature work (one cohesive capability per branch). | `develop` | `develop` via PR | Allowed (author) |
| `fix/<scope>-<slug>` | Non-urgent bug fixes. | `develop` | `develop` via PR | Allowed (author) |
| `chore/<scope>-<slug>` | Tooling, docs, skills, dependencies, CI/CD, config maintenance. | `develop` | `develop` via PR | Allowed (author) |
| `refactor/<scope>-<slug>` | Code restructuring with no external behavior change. | `develop` | `develop` via PR | Allowed (author) |
| `perf/<scope>-<slug>` | Measurable performance or Core Web Vitals optimization. | `develop` | `develop` via PR | Allowed (author) |
| `test/<scope>-<slug>` | Test-only additions or stabilization. | `develop` | `develop` via PR | Allowed (author) |
| `sec/<scope>-<slug>` | Security hardening or vulnerability remediation. | `develop` (or `main` if critical) | `develop` (and `main` if hotfix) | Allowed (author) |
| `release/vX.Y.Z` | Release freeze: version bump, changelog, final QA, E2E, security verification. | `develop` | `main` (tagged) AND back-merged to `develop` | Restricted |
| `hotfix/vX.Y.Z-<slug>` | Urgent production fix for a live defect. | `main` | `main` (tagged) AND back-merged to `develop` | Restricted |

### Naming Rules

- Lowercase kebab-case only.
- Include ticket/issue ID when available: `feat/catalog-42-blow-molding-specs`.
- Maximum 60 characters after the prefix.
- Delete topic branches immediately after merge.

## 2. Atomic Commits

Every commit must represent **one logical, self-contained change** that leaves the repository valid and passing checks.

### Rules

1. **One concern per commit.** Never mix refactoring, formatting churn, feature code, and dependency upgrades in a single commit.
2. **Buildable and testable state.** Do not commit broken builds, half-written files, or failing tests (except an intentional TDD step kept local before squashing or completing the red-green cycle).
3. **Small, reviewable diffs.** Aim for focused commits that can be reverted independently with `git revert <sha>`.
4. **No secrets or generated junk.** Never stage `.env*` (except `.env.example`), credentials, tokens, build caches, or non-English content.
5. **Stage explicitly.** Prefer `git add <paths>` over blind `git add -A` so stray files are never committed.

## 3. Conventional Commits Format

```text
<type>(<scope>): <imperative summary>

[optional body explaining WHY, not WHAT]

[optional footer: BREAKING CHANGE: ..., Closes #123]
```

### Allowed Types

- `feat`: New user-facing or API feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Formatting/whitespace only (no logic change)
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `perf`: Performance improvement
- `test`: Adding or fixing tests
- `build`: Build system or dependency changes
- `ci`: CI/CD workflow changes
- `chore`: Maintenance, agent skills, configs, repo hygiene
- `sec`: Security hardening or remediation
- `revert`: Reverting a previous commit

### Summary Rules

- English only, imperative mood ("add", "configure", "enforce", not "added" or "adds").
- Lowercase start, no trailing period.
- Header line max 72 characters.
- Example: `chore(skills): install official gsap animation skills`
- Example: `feat(catalog): add multi-layer blown film spec comparison table`
- Example: `sec(headers): enforce strict content security policy in middleware`

## 4. Pull Request Workflow

### Before Opening a PR

1. Rebase or merge latest `develop` into your branch and resolve conflicts cleanly.
2. Run repository checks:
   - `node scripts/validate-repo.mjs` (always available)
   - Lint, typecheck, unit, integration, E2E, and security scans (once app code exists)
3. Inspect `git diff --stat develop...HEAD` and confirm every file belongs to the branch scope.
4. Confirm zero Persian or non-English text was introduced anywhere in the diff.

### Creating a PR

- Fill out `.github/PULL_REQUEST_TEMPLATE.md` completely.
- Assign reviewers (when working in a team) and link related issues (`Closes #ID`).
- Target `develop` for normal branches; target `main` only from `release/*` or `hotfix/*`.
- Use **Squash and merge** for messy multi-fix topic branches, or **Create a merge commit (`--no-ff`)** when preserving a clean sequence of atomic commits or merging `release/*` / `hotfix/*` into `main`.

### Local Simulation (Before Remote Is Connected)

When working locally before adding a GitHub remote (`origin`), follow the exact same branch discipline:

```bash
git checkout develop
git checkout -b feat/hero-production-showcase
# ... make atomic commits ...
git checkout develop
git merge --no-ff feat/hero-production-showcase -m "merge: feat/hero-production-showcase into develop"
git branch -d feat/hero-production-showcase
```

### Connecting a Remote & Branch Protection

Once a GitHub repository is created:

```bash
git remote add origin https://github.com/<org>/<repo>.git
git push -u origin main develop
```

Configure GitHub branch protection rules for both `main` and `develop`:

- Require a Pull Request before merging.
- Require passing CI status checks (`repo-hygiene`, lint/typecheck, tests, build, security).
- Require conversation resolution before merging.
- Disallow force pushes and branch deletion.
- Require linear history on `main` OR signed release merge commits (`--no-ff` from `release/*` / `hotfix/*`).
- Require at least 1 approving review on `main`.

## 5. Release & Tagging Flow

```bash
git checkout develop
git pull origin develop
git checkout -b release/v0.1.0
# Bump version, update CHANGELOG.md, run full QA + E2E + security checks
git commit -am "chore(release): prepare v0.1.0"
# Open PR: release/v0.1.0 -> main (merge with --no-ff)
git checkout main
git tag -a v0.1.0 -m "Release v0.1.0"
# Back-merge release/v0.1.0 -> develop (PR with --no-ff)
git push origin main develop --tags
```

## 6. Local Git Hooks

Install the included local hooks (`commit-msg` Conventional Commit check + `pre-commit` English-only / frontmatter / secret check) with:

```bash
node scripts/setup-git-hooks.mjs
```

Never bypass hooks with `--no-verify` unless resolving an emergency explicitly approved by the repository maintainer.
