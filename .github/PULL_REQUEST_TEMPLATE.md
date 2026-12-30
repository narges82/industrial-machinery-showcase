## Summary

<!-- Describe what this PR changes and why. Keep it concise and focused on one atomic scope. -->

## Type of Change

- [ ] `feat` — New feature
- [ ] `fix` — Bug fix
- [ ] `chore` — Tooling, skills, config, or maintenance
- [ ] `docs` — Documentation only
- [ ] `refactor` — Code restructure (no behavior change)
- [ ] `perf` — Performance optimization
- [ ] `test` — Tests only
- [ ] `sec` — Security hardening or fix
- [ ] `ci` — CI/CD workflow change

## Branch & Git Flow Check

- [ ] Branch follows `<type>/<scope>-<slug>` naming from `GITFLOW.md`
- [ ] Commits are atomic and follow Conventional Commits
- [ ] PR targets `develop` (or `main` only for `release/*` / `hotfix/*`)

## Verification Checklist

- [ ] `node scripts/validate-repo.mjs` passes (English-only, frontmatter, secret patterns)
- [ ] Linting, formatting, and typechecking pass (when app code is present)
- [ ] Unit and integration tests pass (frontend & backend)
- [ ] End-to-end Playwright smoke tests pass (including desktop/mobile viewports)
- [ ] GSAP animations clean up properly and respect `prefers-reduced-motion` (if UI changed)
- [ ] Accessibility checks pass (keyboard nav, contrast, ARIA, semantic HTML) (if UI changed)
- [ ] Security checks pass (input validation, auth/CSRF, CSP/headers, zero committed secrets)
- [ ] All added/modified content, comments, and docs are strictly in English

## Screenshots / Live Presentation Verification

<!-- Attach screenshots or note visual/performance checks (LCP, CLS, FPS) if UI changed. -->

## Related Issues

<!-- e.g., Closes #12 -->
