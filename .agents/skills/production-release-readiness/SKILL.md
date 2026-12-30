---
name: production-release-readiness
description: >-
  Use this skill before deploying, promoting a release branch, or finalizing
  production infrastructure for the full-stack industrial machinery website
  (Vercel or containerized self-hosted deployment).
---

# Production Release Readiness

Run this full-stack pre-flight checklist before merging any `release/*` branch into `main` or deploying to production.

## 1. Environment & Configuration

- [ ] `.env.example` documents every required environment variable with safe placeholder values.
- [ ] Server-side startup validates env vars (e.g., Zod schema) and fails fast on missing critical config.
- [ ] Public env vars (`NEXT_PUBLIC_*`) contain zero secrets or private keys.
- [ ] Separate credentials exist for development, staging/preview, and production.

## 2. Build & Code Quality

- [ ] Clean install succeeds (`npm ci`) with committed lockfile and zero unresolved peer conflicts.
- [ ] Typecheck, lint, formatting, and production build pass with zero errors.
- [ ] `node scripts/validate-repo.mjs` passes (English-only content, skill integrity, no secret patterns).
- [ ] No unused debug logs, commented-out dead code, or `TODO: remove before prod` markers remain.

## 3. Security Hardening

- [ ] HTTP security headers verified on the production build (`CSP`, `HSTS`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, frame protection).
- [ ] Rate limiting and server-side validation verified on all write/RFQ endpoints.
- [ ] `npm audit --omit=dev`, Semgrep SAST, and Gitleaks secret scans pass with zero unresolved High/Critical findings.
- [ ] Database migrations are backward-compatible and tested with rollback notes (when a DB is used).
- [ ] Error pages (`404`, `500`) render cleanly with zero stack traces or internal paths.

## 4. Performance, Media & Live Presentation Check

- [ ] Hero image/video uses optimized modern formats, poster fallback, explicit dimensions, and fast CDN caching.
- [ ] Lighthouse mobile & desktop targets checked (`LCP <= 2.5s`, `CLS <= 0.1`, `INP <= 200ms`, Accessibility >= 95, Best Practices >= 95, SEO >= 95).
- [ ] GSAP ScrollTrigger scenes run smoothly at 60fps on target presentation resolution (`1920x1080`) and respect `prefers-reduced-motion`.
- [ ] Rehearse the full live presentation path offline/low-bandwidth graceful fallback (video poster loads immediately if network stalls).

## 5. SEO, Metadata & Legal Readiness

- [ ] Unique English `<title>`, meta description, canonical URL, OpenGraph/Twitter preview images, `sitemap.xml`, and `robots.txt` configured.
- [ ] Structured data (`Organization`, `Product` / `BreadcrumbList`) validates cleanly with no placeholder brand leaks once real content is provided.
- [ ] Placeholder content flags (`isPlaceholder`) checked — warn clearly if sample data is still present before public launch.
- [ ] `/.well-known/security.txt` considered for public production domains.

## 6. Deployment, Observability & Rollback

- [ ] Health endpoint (`/api/health`) returns `200` with minimal non-sensitive status.
- [ ] Structured server logs (no PII/secrets) and error tracking/uptime monitoring wired up.
- [ ] Deployment target verified (primary: **GitHub Pages via GitHub Actions** with static export, free official actions only; optional self-hosted/Vercel only if explicitly requested).
- [ ] Rollback command/procedure verified and tested (re-deploy previous tagged commit via GitHub Actions).
- [ ] Annotated Git tag (`vX.Y.Z`) created on `main` and `release/*` back-merged into `develop`.

## 7. GitHub Pages Zero-Billing Checklist (Primary Target)

- [ ] Repository remains **Public** on a personal account (GitHub Pages + Actions `ubuntu-latest` are 100% free with zero billing).
- [ ] CI/CD workflows use **only** free official actions (`actions/checkout`, `actions/setup-node`, `actions/configure-pages`, `actions/upload-pages-artifact`, `actions/deploy-pages`) — no paid/licensed third-party actions.
- [ ] Build produces pure static output (`out/` or `dist/`) with `basePath` / `assetPrefix` matching `/industrial-machinery-showcase` (or `/` if a custom domain is added).
- [ ] `.nojekyll` file included in the published static directory so `_next/` or underscore-prefixed assets are served cleanly.
- [ ] `404.html` fallback included and unoptimized/pre-sized static images (AVIF/WebP) used since Next.js image optimization server is unavailable on Pages.
- [ ] Security notes documented: GitHub Pages does not allow custom HTTP response headers, so apply safe meta CSP where compatible, strict XSS avoidance, and client-side + external free-tier endpoint validation for RFQ forms (plus `mailto:` fallback).
- [ ] GitHub Pages source set to **GitHub Actions** in repository settings (`Settings -> Pages -> Build and deployment -> Source: GitHub Actions`).
