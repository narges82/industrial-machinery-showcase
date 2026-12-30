---
name: fullstack-testing-matrix
description: >-
  Use this skill when designing, writing, running, or reviewing tests across
  the full stack — including frontend unit/component/accessibility/animation
  tests, backend API/database/contract tests, security tests, and end-to-end
  Playwright tests before merging or deploying.
---

# Full-Stack Testing Matrix

Every feature and bug fix must be verified across the relevant layers of the testing pyramid. Do not claim a task is complete until fresh test output confirms green results.

## 1. Frontend Testing Layer

- **Unit & Component Tests (Vitest + React Testing Library)**
  - Test catalog filtering, spec matrix formatting, RFQ form validation states, unit conversions (mm/in, kg/h), navigation drawers, and error/empty/loading states.
  - Query by accessible role/label (`getByRole`, `getByLabelText`), not fragile CSS selectors or internal implementation details.
- **Accessibility Tests (`axe-core` / `@axe-core/playwright` + manual keyboard pass)**
  - Zero critical or serious WCAG 2.2 AA violations.
  - Keyboard-only navigation across menus, catalog filters, modals, video controls, and RFQ forms; visible focus rings; valid heading hierarchy; proper `alt` text and ARIA labels.
- **Motion & GSAP Safety Tests**
  - Verify content stays visible and legible when `prefers-reduced-motion: reduce` is active.
  - Verify zero console warnings, duplicate `ScrollTrigger` instances, or memory leaks across route transitions.
- **Visual & Performance Regression**
  - Check desktop (`1920x1080`, `1440x900`), tablet (`768x1024`), and mobile (`390x844`) viewports for overflow, clipping, and media aspect ratios.
  - Measure Core Web Vitals (`LCP <= 2.5s`, `CLS <= 0.1`, `INP <= 200ms`) via Lighthouse / `web-perf` / Chrome DevTools.

## 2. Backend Testing Layer

- **Schema & Domain Unit Tests (Vitest + Zod)**
  - Verify all machine content files validate cleanly against schemas (no missing required specs, valid slugs, English-only strings).
  - Verify RFQ payload validation rejects malformed emails, oversized payloads, invalid machine IDs, and unexpected fields.
- **API Route / Integration Tests**
  - Test success paths (`200`/`201`), validation failures (`400`/`422`), method rejections (`405`), rate-limit responses (`429`), and server error sanitization (`500` never leaks stack traces or internals).
  - Verify database queries use parameterized ORM methods (Prisma/Postgres) against a disposable test DB or transaction rollback.
  - Verify idempotency and graceful handling when external email/notification providers fail or timeout.
- **API Contract Tests**
  - Confirm response JSON shapes match TypeScript contracts/OpenAPI specs and omit internal fields (`passwordHash`, raw DB error messages, private notes).

## 3. Security Testing Layer

- **Static Analysis & Dependency Hygiene**
  - Run `npm audit --omit=dev` (or lockfile audit) and triage High/Critical advisories.
  - Run Semgrep / ESLint security rules (`sast-configuration`, `semgrep`) and Gitleaks secret scanning (`secrets-management`).
  - Run `differential-review` on security-sensitive PRs (auth, uploads, API routes, headers, env handling).
- **Dynamic & Automated Security Assertions**
  - **Security headers**: Assert `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `X-Frame-Options` / `frame-ancestors`.
  - **Injection & XSS**: Submit `<script>`, SQL metacharacters, path traversal (`../`), and oversized strings into search, filter, and RFQ endpoints — verify strict rejection or safe escaping.
  - **CSRF & Origin**: Verify state-changing endpoints enforce same-origin/CSRF protection and safe `SameSite`/`HttpOnly`/`Secure` cookies (if sessions are used).
  - **Rate Limiting & Anti-Abuse**: Assert repeated RFQ submissions hit `429 Too Many Requests` without degrading page reads.
  - **File Handling (if uploads or PDF downloads exist)**: Enforce allowlisted extensions/MIME types, size caps, safe filenames, and zero open redirects.
  - **Information Disclosure**: Verify `/.env`, `/.git`, debug endpoints, and source maps are not exposed in production builds.

## 4. End-to-End (E2E) Testing Layer (Playwright)

Pair with `webapp-testing` and `playwright-cli` skills for browser execution.

- **Critical Presentation User Journeys**
  1. Home page renders hero, technology, catalog preview, video poster/fallback, and navigation with zero console errors or failed network requests (`>= 400`).
  2. Catalog filtering narrows machines accurately and preserves URL query state across reload.
  3. Machine detail page displays technical specs, handles missing optional media gracefully, and links to pre-filled RFQ form.
  4. RFQ submission succeeds with valid input, shows clear validation errors on invalid input, and triggers accessible confirmation state.
  5. Reduced-motion and mobile navigation drawer flows work cleanly.
  6. Production smoke test runs against built server (`npm run build && npm run start`), not only dev mode.
- **CI Execution**
  - Run E2E against Chromium (plus WebKit/Firefox on `release/*`), upload Playwright traces/screenshots on failure, and quarantine flaky specs only with a tracked issue.

## 5. Minimum Release Gate Matrix

| Change Type | Required Tests |
| :--- | :--- |
| Docs / Skills / Config | `node scripts/validate-repo.mjs` + YAML/JSON checks |
| UI / GSAP Component | Lint, typecheck, unit/component, a11y, reduced-motion, E2E smoke |
| API / DB Change | Lint, typecheck, unit, integration, security header/input tests, E2E |
| Security / Auth / Headers | All of the above + SAST (`semgrep`), dependency audit, negative security tests |
| `release/*` Branch | Full suite + production build E2E + Lighthouse CWV + secret scan + manual live-presentation rehearsal |
