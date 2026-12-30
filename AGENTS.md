# AGENTS.md — Repository Rules & Engineering Contract

Read this file completely before planning, editing, testing, or committing anything in this repository.

## 1. Project Identity & Current Phase

- **Product:** Live-presentation full-stack website for an **international B2B industrial machinery manufacturer** specializing in **plastic and nylon film production equipment** (single/multi-layer blown film lines, stretch film, cellophane/CPP, wide-width nylon, auxiliary systems, and turnkey plant solutions).
- **Positioning:** Authoritative international engineering & manufacturing showcase (benchmark style: ZHUXIN Machinery, YIZUMI). **Never** design or frame it like a retail e-commerce store.
- **Hosting & Zero-Billing Policy:**
  - Production hosting target is **GitHub Pages via GitHub Actions** (`https://narges82.github.io/industrial-machinery-showcase/`) on a **Public personal repository** with **zero billing**.
  - Use **ONLY** 100% free official GitHub Actions (`actions/checkout`, `actions/setup-node`, `actions/configure-pages`, `actions/upload-pages-artifact`, `actions/deploy-pages`) on `ubuntu-latest`. **Never** add paid, trial, or license-key-gated actions (such as commercial scanners or SaaS CI tokens).
  - For Phase 2, design for **static export** (e.g., Next.js `output: "export"`, `images: { unoptimized: true }`, configurable `basePath`). Because GitHub Pages serves static assets only (no Node runtime/API routes/DB), wire the RFQ form to a free-tier static form endpoint (or `mailto:` fallback) unless the owner explicitly configures an external backend later.
- **Current Phase:** **Phase 1 — Foundation, Skills, MCPs, Git Flow & Governance.**
  - Do **NOT** scaffold or generate the website template, `package.json` app code, or UI pages until the project owner explicitly instructs to begin Phase 2.
  - When Phase 2 begins, follow `docs/DESIGN_REFERENCE_BRIEF.md` and keep all product content in typed, schema-validated placeholder files ready for owner-supplied assets and specs.

## 2. Hard Rule: 100% English Repository

- Every file created or edited in this repository — code, comments, UI copy, placeholder specs, alt text, docs, tests, branch names, commit messages, and PR descriptions — **must be strictly in English**.
- **Never** introduce Persian or Arabic script characters into any tracked file or commit.
- `helper.md` is a local user-supplied reference brief ignored by Git (`.gitignore`). Do not modify, delete, or copy non-English text from it. Use the English synthesis in `docs/DESIGN_REFERENCE_BRIEF.md` instead.
- Run `node scripts/validate-repo.mjs` before every commit to verify compliance.

## 3. What You MUST Do

1. **Follow Git Flow strictly** (`GITFLOW.md` + `git-flow-atomic-workflow` skill):
   - Branch from `develop` using `<type>/<scope>-<slug>` (`feat/`, `fix/`, `chore/`, `refactor/`, `perf/`, `test/`, `sec/`).
   - Make **atomic, single-concern commits** using Conventional Commits (`<type>(<scope>): <imperative english summary>`).
   - Stage explicit file paths (`git add <paths>`), never blind `git add -A`.
   - Open PRs (targeting `develop`, or `main` only from `release/*` / `hotfix/*`) using `.github/PULL_REQUEST_TEMPLATE.md`.
2. **Load relevant workspace skills first** (see Section 5) before writing code, animations, APIs, tests, or CI/CD configs.
3. **Design for live widescreen presentation:**
   - High-contrast industrial design system, crisp typography, generous whitespace, responsive across `1920x1080`, `1440x900`, `768x1024`, and `390x844`.
   - Smooth 60fps GSAP animations with `useGSAP` / `gsap.context()` cleanup and `prefers-reduced-motion: reduce` support.
   - Schema-driven content (`isPlaceholder: true` flag on sample data until real specs arrive).
4. **Build secure by default:**
   - Validate all external inputs server-side (e.g., Zod), parameterize all database queries, sanitize rendered output, enforce strict HTTP security headers (`CSP`, `HSTS`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), and apply rate limiting to write/RFQ endpoints.
   - Keep all secrets in environment variables; document only placeholder keys in `.env.example`.
5. **Verify before claiming done** (`verification-before-completion` + `fullstack-testing-matrix`):
   - Run fresh validation, lint, typecheck, unit, integration, security, and E2E tests matching the change type, and report actual command output.
6. **Keep documentation and manifests current:**
   - Record any newly added external skill in `.agents/SKILLS_LOCK.json` with source URL, pinned commit SHA, path, and license.

## 4. What You MUST NOT Do

- **Never** add Persian/Arabic text or non-English strings to repository files or Git commits.
- **Never** push or commit directly to `main` or `develop` after repository bootstrap.
- **Never** bypass hooks (`--no-verify`), silence failing tests, or skip security checks to force a merge.
- **Never** commit `.env`, API keys, tokens, private keys, build artifacts, or `node_modules/`.
- **Never** build e-commerce retail patterns (shopping cart, coupons, checkout, star ratings, discount banners).
- **Never** hardcode machine specs or copy competitor logos/text/media from benchmark sites.
- **Never** animate layout-thrashing properties (`top`, `left`, `width`, `height`) with GSAP when `transform`, `opacity`, or `clip-path` work.
- **Never** swallow errors silently, expose stack traces in API responses, or interpolate untrusted GitHub Actions inputs directly inside `run:` steps.
- **Never** add paid, subscription, or license-key-gated GitHub Actions or SaaS services to CI/CD (project operates with zero billing on GitHub Free + public repo + GitHub Pages).
- **Never** execute downloaded third-party scripts without inspecting them first.
- **Never** start scaffolding Phase 2 website code while the user only requested Phase 1 setup.

## 5. Skill Routing Matrix

Activate the matching skill in `.agents/skills/` before starting work in each area:

| Domain | Skills to Activate |
| :--- | :--- |
| Industrial IA & live presentation | `industrial-machinery-showcase`, `frontend-design`, `web-design-guidelines` |
| React architecture & UI transitions | `vercel-composition-patterns`, `vercel-react-view-transitions` |
| GSAP animations & scroll choreography | `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-react`, `gsap-performance`, `gsap-utils` |
| Accessibility & Core Web Vitals | `wcag-audit-patterns`, `web-perf` |
| Backend APIs & databases | `api-design-principles`, `supabase-postgres-best-practices`, `prisma-orm-setup`, `prisma-client-api` |
| Full-stack testing & QA | `fullstack-testing-matrix`, `webapp-testing`, `playwright-cli`, `test-driven-development`, `systematic-debugging`, `verification-before-completion` |
| Security & code review | `security-audit`, `differential-review`, `semgrep`, `sast-configuration`, `stride-analysis-patterns`, `supply-chain-risk-auditor`, `requesting-code-review` |
| CI/CD, secrets & production deploy | `github-actions-templates`, `secrets-management`, `deployment-pipeline-design`, `production-release-readiness` |
| Git Flow & commits | `git-flow-atomic-workflow` |

> Global plugins (Vercel, Chrome DevTools, Google Developer Knowledge) also remain available alongside `.agents/skills/`. See `docs/MCPS_AND_PLUGINS.md`.

## 6. Key Project Paths

- `GITFLOW.md` — Branching, atomic commits, Conventional Commits, PR & release rules
- `docs/DESIGN_REFERENCE_BRIEF.md` — English synthesis of benchmark sites and homepage plan
- `docs/MCPS_AND_PLUGINS.md` — Installed skills, workspace MCP kit, and Marketplace plugins
- `.agents/skills/` — Auto-discovered workspace skills (36 total: 32 vendored + 4 project-specific)
- `.agents/SKILLS_LOCK.json` — Pinned commit SHA & license provenance for external skills
- `.agents/plugins/industrial-web-mcp-kit/` — Optional workspace MCP server plugin bundle
- `scripts/validate-repo.mjs` — English-only, skill frontmatter, JSON, and secret-pattern validator
- `scripts/setup-git-hooks.mjs` — Local `pre-commit` and `commit-msg` hook installer
