# Vendored Full-Stack Subset Notice

This directory contains a curated **full-stack web security subset** vendored from [`lufox-digital/security-audit-skill`](https://github.com/lufox-digital/security-audit-skill) at the commit SHA pinned in `.agents/SKILLS_LOCK.json`.

- **Included:** Core standards (OWASP Top 10, CWE Top 25, CVSS), API/frontend/React/Node.js/JS-TS security, authentication, input validation, file upload, path traversal, security headers, cryptography, IaC, CI/CD & GitHub Actions security, supply-chain security, and JS/Node/secrets scanners.
- **Excluded:** Unrelated CMS/mobile/language-specific modules (TYPO3, PHP, WordPress, Drupal, Joomla, Symfony, Vue, Go, Java, Python, C#, Android, iOS, AWS-only scanner).
- **Local Hygiene Edits:** Three upstream documentation example strings (`AKIA...` / `ghp_...` placeholders and two non-ASCII digit glyphs) were replaced with ASCII descriptions/redacted placeholders so Gitleaks and the repository's English-only validator pass cleanly. Additionally, `references/file-upload-security.md` was replaced with a clean defensive checklist because the upstream file contained example payload snippets flagged by Windows Defender.
- **Licenses:** Preserved verbatim in `LICENSE-MIT` and `LICENSE-CC-BY-SA-4.0`.
