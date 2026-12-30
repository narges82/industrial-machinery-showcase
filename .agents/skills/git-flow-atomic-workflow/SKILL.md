---
name: git-flow-atomic-workflow
description: >-
  Use this skill whenever initializing branches, creating atomic commits,
  preparing pull requests, merging release/hotfix branches, or verifying Git
  Flow compliance in this repository.
---

# Git Flow & Atomic Commit Workflow

Follow `GITFLOW.md` strictly for every repository change.

## Branch Selection

1. Check current branch and status: `git status --short --branch`
2. Never commit directly to `main` or `develop` (except during initial repository bootstrap).
3. Create a correctly prefixed branch from `develop`:
   - `feat/<scope>-<slug>` — new feature
   - `fix/<scope>-<slug>` — bug fix
   - `chore/<scope>-<slug>` — docs, skills, tooling, config, deps
   - `refactor/<scope>-<slug>` — internal restructure
   - `perf/<scope>-<slug>` — performance optimization
   - `test/<scope>-<slug>` — test additions/fixes
   - `sec/<scope>-<slug>` — security hardening/remediation
4. Use `release/vX.Y.Z` (from `develop`) for releases and `hotfix/vX.Y.Z-<slug>` (from `main`) for urgent production fixes.

## Making Atomic Commits

1. Inspect changes before staging: `git status` and `git diff`.
2. Group changes by **one logical concern per commit** (for example: external skills, custom skills, MCP config, CI workflows, governance docs).
3. Stage explicit paths (`git add path/to/file`), never blind `git add -A`.
4. Run `node scripts/validate-repo.mjs` before committing to catch non-English text, invalid `SKILL.md` frontmatter, malformed JSON, or secret patterns.
5. Write Conventional Commit messages in English imperative mood (`<type>(<scope>): <summary>` <= 72 chars, no trailing period).
6. Never use `--no-verify` to bypass hooks.

## Pull Request & Merge Checklist

1. Confirm `git log --oneline develop..HEAD` shows a clean sequence of atomic commits.
2. Confirm `git diff --stat develop...HEAD` contains zero unrelated files, zero secrets, and zero non-English text.
3. Run all applicable checks from `fullstack-testing-matrix`.
4. Fill out `.github/PULL_REQUEST_TEMPLATE.md` completely when opening a PR on GitHub (or document the same summary in the local merge commit message before a remote is attached).
5. Merge into `develop` with `--no-ff` (or squash if cleaning up WIP commits), delete the topic branch, and push when remote is configured.
6. For `release/*` and `hotfix/*`, merge into `main`, create an annotated tag (`git tag -a vX.Y.Z -m "Release vX.Y.Z"`), and back-merge into `develop`.
