# Industrial Plastic & Nylon Machinery Showcase (Setup Phase)

Foundation repository for a live-presentation full-stack website showcasing an international **plastic and nylon film manufacturing machinery** company.

> **Status:** Phase 1 complete (agent governance, full-stack skills, MCP kit, Git Flow, zero-billing CI hygiene). The initial website template will be created in Phase 2 once confirmed.

## Hosting & Billing Target

- **Primary deployment target:** [GitHub Pages](https://narges82.github.io/industrial-machinery-showcase/) via **GitHub Actions** (100% free on this public personal repository — zero billing).
- **CI/CD rule:** Workflows use only free official GitHub Actions (`actions/checkout`, `actions/setup-node`, `actions/configure-pages`, `actions/upload-pages-artifact`, `actions/deploy-pages`) and zero-dependency local validation scripts. No paid or license-key-gated actions are permitted.

## Repository Policy

- **English only:** All code, comments, UI content, specs, docs, branches, commits, and PRs must be strictly in English.
- **Atomic Git Flow:** Follow [`GITFLOW.md`](./GITFLOW.md) for branch naming, atomic commits, Conventional Commits, and PR gates.
- **Agent Rules:** Read [`AGENTS.md`](./AGENTS.md) before making any changes.

## Directory Layout

```text
.
├── AGENTS.md                           # Mandatory rules, guardrails, and skill routing
├── GITFLOW.md                          # Branching, atomic commit, PR, and release workflow
├── docs/
│   ├── DESIGN_REFERENCE_BRIEF.md       # English synthesis of benchmark sites & IA plan
│   └── MCPS_AND_PLUGINS.md             # Catalog of skills, MCPs, and Marketplace plugins
├── scripts/
│   ├── validate-repo.mjs               # Validates English-only, SKILL.md, JSON, secrets
│   └── setup-git-hooks.mjs             # Installs local pre-commit & commit-msg hooks
├── .github/
│   ├── PULL_REQUEST_TEMPLATE.md        # PR review & verification checklist
│   ├── ISSUE_TEMPLATE/                 # Feature request & bug report templates
│   └── workflows/repo-hygiene.yml      # Automated CI check + Gitleaks secret scan
└── .agents/
    ├── SKILLS_LOCK.json                # Pinned upstream SHAs & licenses (32 external skills)
    ├── skills/                         # 36 curated workspace skills (32 GitHub + 4 custom)
    └── plugins/industrial-web-mcp-kit/ # Optional MCP bundle (disabled by default)
```

## Quick Commands

```bash
# Validate English-only compliance, skill frontmatter, JSON syntax, and secret patterns
node scripts/validate-repo.mjs

# Install local Git hooks (pre-commit validation + Conventional Commits check)
node scripts/setup-git-hooks.mjs
```

## Next Phase (Template Build)

When ready to begin Phase 2:

1. Confirm preferred stack (recommended: Next.js App Router + TypeScript + Tailwind CSS + GSAP + Zod + Vitest + Playwright, plus optional PostgreSQL/Prisma for RFQ storage).
2. Create a feature branch from `develop` (e.g., `feat/template-foundation`).
3. Build the typed, schema-validated English placeholder template following `industrial-machinery-showcase`, `frontend-design`, `gsap-*`, `security-audit`, and `fullstack-testing-matrix`.
