---
name: industrial-machinery-showcase
description: >-
  Use this skill when designing, structuring, or building pages, components,
  content schemas, or GSAP animations for the industrial plastic and nylon
  manufacturing machinery live presentation website.
---

# Industrial Machinery Showcase

Use this skill to keep every design, UX, architecture, and content decision aligned with an **international B2B industrial machinery manufacturer** presenting live to executives, distributors, and factory buyers.

## Positioning Guardrails

1. **NOT an e-commerce store.** Never add retail shopping carts, coupon fields, star ratings, or discount badges.
2. **Engineering authority first.** Lead with real production throughput, layer architecture, film width tolerances, energy savings, screw/die engineering, certifications (ISO/CE), turnkey commissioning, and global after-sales support.
3. **Live presentation ready.** Optimize for 16:9 widescreen projectors/displays as well as tablets and phones:
   - Generous whitespace, bold industrial typography, high-contrast surfaces, restrained color palette (slate/graphite/steel neutrals plus one sharp industrial accent).
   - Smooth, deliberate GSAP scroll-driven choreography (`gsap-core`, `gsap-scrolltrigger`, `gsap-react`, `gsap-performance`).
   - Support `prefers-reduced-motion: reduce` for every animated scene and keep all primary specs readable without waiting on long animations.
   - Keep hero and production-line video muted, inline, poster-backed, and LCP-safe.
4. **English-only content.** Every UI label, machine spec, alt text, metadata field, datasheet placeholder, and code comment must be written in English.

## Content-Driven Architecture

The owner will supply final copy, technical specs, images, and videos after the initial template is built. Separate content from presentation:

- Define typed, schema-validated data modules (e.g., Zod schemas in `src/lib/schemas/machine.ts`).
- Store placeholder data in `src/content/` (`site.ts`, `categories.ts`, `machines/*.json|ts`, `services.ts`, `faq.ts`) clearly flagged with `isPlaceholder: true` or marked as sample specifications.
- Never hardcode machine names, outputs, or image URLs inside React components.
- Support optional media slots (video loop, cutaway diagram, gallery, downloadable PDF datasheet) with graceful fallbacks when real assets are not yet supplied.

## Core Information Architecture

1. **Home / Live Presentation Flow**
   - Full-bleed production line hero (machine in active operation + primary CTA to Catalog & Request Quote)
   - Key engineering metrics strip (output, film width, layer range, energy efficiency, service countries)
   - Core technology story (screw/die precision, multi-layer co-extrusion, PLC/HMI automation)
   - Product category showcase (Single-Layer Blown Film, Multi-Layer Co-Extrusion, Stretch Film, Cellophane/CPP, Wide-Width Nylon, Auxiliary Equipment)
   - Technical comparison spotlight
   - Production line video walkthrough
   - Turnkey plant solutions & global support
   - Request for Quote (RFQ) / live consultation CTA
2. **Product Catalog (`/machines`)** — Filter by line category, layer count, film width, and output capacity.
3. **Machine Detail (`/machines/[slug]`)** — Hero media, engineering highlights, structured specification matrix table, optional material compatibility, video tab, PDF datasheet slot, related lines, and pre-filled RFQ button.
4. **Technology & R&D (`/technology`)** — Manufacturing standards, QC process, energy efficiency, automation.
5. **Turnkey Services (`/services`)** — Factory planning, installation, commissioning, training, spare parts.
6. **About & Global Reach (`/about`)** — Company overview, facility capacity, certifications, export footprint.
7. **Contact / RFQ (`/contact`)** — Server-validated B2B inquiry form with Zod validation, rate limiting, honeypot/anti-bot check, and safe error handling.

## Quality Checklist Before Shipping UI

- [ ] Reference `docs/DESIGN_REFERENCE_BRIEF.md` for IA expectations without copying competitor brand assets.
- [ ] Run `frontend-design` and `web-design-guidelines` checks to avoid generic AI templates.
- [ ] Confirm all GSAP timelines use `useGSAP` / `gsap.context()`, animate only `transform`/`opacity`/`clip-path`, and clean up on unmount.
- [ ] Confirm heavy machinery imagery uses responsive formats (AVIF/WebP), explicit dimensions (zero CLS), and priority loading only on the LCP hero.
