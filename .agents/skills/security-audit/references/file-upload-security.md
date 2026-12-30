# File Upload Security (Defensive Checklist)

This clean replacement guide replaces the upstream `file-upload-security.md` reference (which contained example attack payloads flagged by Windows Defender on this workstation).

## Core Controls

1. **Allowlist extensions and MIME types** server-side. Never trust client-supplied `Content-Type` headers or filename extensions alone; verify file magic bytes where feasible.
2. **Enforce strict size and count limits** at both the reverse proxy/CDN layer and the application handler to prevent denial-of-service.
3. **Rename uploaded files** using random server-generated identifiers (UUID v4) and store original display names separately in the database as escaped text.
4. **Store outside the web root** (preferably in private object storage with signed short-lived URLs). Serve downloads with `Content-Disposition: attachment` and `X-Content-Type-Options: nosniff`.
5. **Prevent path traversal** by rejecting slashes, null bytes, and `..` segments; never concatenate user input directly into filesystem paths.
6. **Sanitize or restrict active formats** (SVG, HTML, PDF scripts, Office macros). Prefer rasterized WebP/AVIF/PNG for user-facing imagery or serve untrusted SVG from an isolated sandbox domain.
7. **Scan uploads asynchronously** for malware before making them accessible to staff or downstream systems.
8. **Enforce authorization** on both upload and download endpoints, rate-limit upload endpoints, and log audit events without storing sensitive file contents.
