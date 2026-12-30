# MCP Servers, Plugins & Skills Catalog

This document tracks every skill, plugin, and Model Context Protocol (MCP) server configured or recommended for full-stack development, security auditing, testing, and production deployment.

## 1. Workspace Skills (`.agents/skills/`) — 36 Skills

All external skills are pinned with repository URL, commit SHA, source path, and license in `.agents/SKILLS_LOCK.json`.

### GSAP Motion (`greensock/gsap-skills`)
- `gsap-core` — Tweens, easing, staggers, defaults, `matchMedia`
- `gsap-timeline` — Sequencing, labels, nesting, playback control
- `gsap-scrolltrigger` — Scroll-linked motion, pinning, scrubbing, triggers
- `gsap-plugins` — ScrollTo, ScrollSmoother, Flip, Draggable, Observer
- `gsap-react` — `useGSAP` hook, refs, `gsap.context()`, cleanup
- `gsap-performance` — 60fps compositing, avoiding layout thrashing, `will-change`
- `gsap-utils` — `clamp`, `mapRange`, `normalize`, `snap`, `toArray`, `wrap`

### Frontend, Design, Accessibility & Performance
- `frontend-design` (`anthropics/skills`) — Distinctive, non-generic industrial UI direction
- `vercel-composition-patterns` (`vercel-labs/agent-skills`) — Scalable React component composition
- `vercel-react-view-transitions` (`vercel-labs/agent-skills`) — Native React View Transitions
- `web-design-guidelines` (`vercel-labs/agent-skills`) — UI/UX & Web Interface Guidelines audits
- `wcag-audit-patterns` (`wshobson/agents`) — WCAG 2.2 accessibility auditing & remediation
- `web-perf` (`cloudflare/skills`) — Core Web Vitals, LCP/CLS/INP, Lighthouse optimization

### Backend & Database
- `api-design-principles` (`wshobson/agents`) — REST/GraphQL API contracts & pagination/errors
- `supabase-postgres-best-practices` (`supabase/agent-skills`) — Postgres indexing, RLS, query tuning
- `prisma-orm-setup` (`prisma/skills`) — Prisma ORM schema & database configuration
- `prisma-client-api` (`prisma/skills`) — Prisma Client queries, filters, transactions

### Testing & Engineering Discipline
- `webapp-testing` (`anthropics/skills`) — Local web server lifecycle + Playwright testing
- `playwright-cli` (`microsoft/playwright-cli`) — Official Playwright CLI browser automation
- `test-driven-development` (`obra/superpowers`) — Red-green-refactor TDD discipline
- `systematic-debugging` (`obra/superpowers`) — Root-cause debugging methodology
- `verification-before-completion` (`obra/superpowers`) — Evidence-based verification gate
- `requesting-code-review` (`obra/superpowers`) — Structured pre-merge review workflow

### Security & AppSec
- `security-audit` (`lufox-digital/security-audit-skill`, web/full-stack subset) — OWASP Top 10, CWE Top 25, CVSS, API/Frontend/React/Node/JS/TS/IaC/headers/supply-chain references
- `differential-review` (`trailofbits/skills`) — Security-focused PR & diff auditing
- `semgrep` (`trailofbits/skills`) — Static analysis scanning workflows with Semgrep
- `supply-chain-risk-auditor` (`trailofbits/skills`) — Dependency supply-chain risk assessment
- `sast-configuration` (`wshobson/agents`) — Automated SAST pipeline setup
- `stride-analysis-patterns` (`wshobson/agents`) — STRIDE threat modeling

### CI/CD, Secrets & Production
- `github-actions-templates` (`wshobson/agents`) — Production CI/CD GitHub Actions patterns
- `secrets-management` (`wshobson/agents`) — Secrets handling for CI/CD and deployments
- `deployment-pipeline-design` (`wshobson/agents`) — Multi-stage pipelines, gates, rollbacks

### Project-Specific Skills (Authored Locally)
- `industrial-machinery-showcase` — B2B plastic/nylon machinery presentation IA & content schemas
- `fullstack-testing-matrix` — Unified frontend, backend, security, and E2E testing matrix
- `git-flow-atomic-workflow` — Operational runbook matching `GITFLOW.md`
- `production-release-readiness` — Full pre-flight checklist before production launch

---

## 2. Workspace MCP Plugin Bundle

Location: `.agents/plugins/industrial-web-mcp-kit/`

Ships with `"disabled": true` by default so opening the repo never runs unexpected `npx` downloads.

### Ready-to-Enable Zero-Secret Servers (`mcp_config.json`)
| Server | Package | Purpose |
| :--- | :--- | :--- |
| `playwright` | `@playwright/mcp@latest` | Headless browser automation, accessibility snapshots, E2E debugging |
| `context7` | `@upstash/context7-mcp@latest` | Up-to-date framework/library docs (Next.js, React, GSAP, Tailwind, Zod, Prisma) |
| `memory` | `@modelcontextprotocol/server-memory@latest` | Lightweight local knowledge graph for architecture decisions |

### Optional Extended Servers (`mcp_config.full.example.json`)
| Server | Requirement | Purpose |
| :--- | :--- | :--- |
| `github` | `GITHUB_PERSONAL_ACCESS_TOKEN` env var | PR creation, issue triage, GitHub Actions checks |
| `postgres` | `DATABASE_URL` env var | Read-only/dev database schema & query inspection |
| `semgrep` | Docker (`ghcr.io/semgrep/mcp`) | Local Semgrep static security analysis via MCP |

> Never commit real tokens, API keys, or database credentials into any `mcp_config.json` file.

---

## 3. Recommended Antigravity Marketplace Plugins (Optional One-Click Install)

Install only the plugins you want directly from the Antigravity Marketplace UI:

- **Modern Web Guidance** (`antigravity-plugins-official/plugin/modern-web-guidance-plugin`) — Latest HTML/CSS/JS web platform best practices.
- **GitHub** (`antigravity-plugins-official/plugin/github`) — Official `gh` CLI setup, PR reviews, issue triage, and Actions debugging (especially helpful since `gh` is not yet installed on this machine).
- **Context7** (`antigravity-plugins-partners/plugin/context7`) — Managed Marketplace alternative to running `@upstash/context7-mcp` locally.
- **SonarQube** (`antigravity-plugins-partners/plugin/sonarqube`) — Code quality, vulnerability, and secret verification in the coding loop.
- **Supabase** (`antigravity-plugins-partners/plugin/supabase`) — Optional if PostgreSQL/Auth/Storage will be hosted on Supabase.

---

## 4. Already-Installed Global Plugins (Verified in Session)

Avoid duplicating these inside `.agents/skills/`:

- **Vercel** (`vercel-plugin`) — `react-best-practices`, `deployments-cicd`, `auth`, `env-vars`, `cdn-caching`, `runtime-cache`, `routing-middleware`, `custom-metrics`, `vercel-cli`, `vercel-firewall`, `vercel-functions`, `vercel-storage`, `vercel-tracing`, `verification`, `workflow`, and more.
- **Chrome DevTools** (`chrome-devtools-plugin`) — `chrome-devtools`, `a11y-debugging`, `cookie-debugging`, `debug-optimize-lcp`, `inspect-in-devtools`, `memory-leak-debugging`.
- **Google Developer Knowledge** (`google-developer-knowledge`) — Official Google web/cloud/developer docs retrieval.
