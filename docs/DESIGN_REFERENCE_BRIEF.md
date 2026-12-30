# Industrial Machinery Design & Reference Brief

This English-only brief synthesizes the benchmark websites and positioning guidance provided in the local reference file (`helper.md`). All website copy, metadata, UI labels, code, and documentation must remain strictly in English.

## 1. Product Domain

An international B2B industrial machinery manufacturer specializing in **plastic and nylon film manufacturing equipment**, including:

- Single-layer and multi-layer (co-extrusion) blown film production lines
- Stretch film extrusion lines
- Cellophane / CPP / OPP packaging film equipment
- Wide-width nylon and agricultural/industrial film lines
- Auxiliary extrusion, winding, slitting, gravure/flexo printing, and bag-making machinery
- Turnkey factory layout, installation, commissioning, spare parts, and technical service

## 2. Positioning Principle

- **Present as an international industrial machinery manufacturer**, NOT a generic e-commerce storefront or retail catalog.
- Prioritize engineering authority, precision, throughput metrics, reliability, certifications (e.g., CE, ISO), factory scale, and global after-sales support.
- Optimize the experience for **live executive/client presentation** (large widescreen hero sections, smooth scroll-driven storytelling via GSAP, clean presenter pacing, fast loading, zero layout jank).

## 3. Benchmark Sites to Study (Structure & Information Architecture)

### Primary International Benchmarks

1. **ZHUXIN Machinery** (`http://www.zhuxinmachine.com` / `http://www.chinazxin.com`) — Blown film & plastic packaging machinery catalog architecture, production line taxonomy, export-ready B2B framing.
2. **YIZUMI** (international plastics machinery benchmark) — High-end corporate engineering aesthetic, industrial hero photography, R&D storytelling, global service footprint, structured spec sheets.

### Regional Industry Benchmarks (IA & Category Inspiration Only)

1. **Farzin Industrial Group** (`https://www.farzin-group.com`) — Single-layer/multi-layer film lines, stretch film, cellophane, and wide nylon line positioning.
2. **Dehghani Plastic** (`https://dehghaniplastic.com/`) — Machine showcase, turnkey production line setup, technical articles, and service offerings.
3. **Matin Machin** (`https://www.matinmachin.ir`) — Machinery and production-line presentation flow.
4. **Sedighi Machinery** (`https://sedighico.com/`) — Visual presentation of industrial products and engineering services.
5. **Pars Machinery** (`https://npmachinery.ir`) — Equipment categorization and technical support structure.

> **Important:** Do NOT copy branding, text, imagery, or non-English strings from any benchmark site. All final content, images, videos, and specs will be supplied by the project owner.

## 4. Recommended Homepage Sections (For the Next Template Phase)

When the user instructs us to build the initial website template (not in Phase 1):

1. **Full-Bleed Production Hero** — Large cinematic image or muted looping video of industrial film extrusion machinery in active operation, paired with a crisp headline and primary live-demo / RFQ actions.
2. **Core Technology & Engineering Highlights** — Screw/die engineering, multi-layer control, energy efficiency, PLC automation, and precision tolerances with subtle scroll-triggered GSAP storytelling.
3. **Interactive Product Catalog** — Filterable machinery categories (e.g., Blown Film Lines, Stretch Film, Multi-Layer Co-Extrusion, Wide Nylon, Auxiliary Systems) leading to detailed machine specification pages.
4. **Technical Specification Matrix** — Structured, scannable tables (film width, output kg/h, screw diameter, power rating, layer count, thickness range) and downloadable datasheet slots.
5. **Production Line Video & Live Process Walkthrough** — Dedicated high-impact video section showing complete end-to-end production lines in operation, with graceful fallback poster images and reduced-motion support.
6. **Turnkey Factory Solutions & Global Services** — Consultation, installation, operator training, commissioning, and spare-parts support.
7. **Request for Quote (RFQ) & Presentation Contact** — Clean B2B inquiry workflow validated server-side with rate limiting and spam protection.

## 5. Content Readiness Strategy

Because final product content, photos, videos, and specs will be provided later:

- Build the future template around **typed, schema-validated content files** (e.g., `src/content/machines/`, `src/content/site.ts`) so swapping real data requires zero component rewrites.
- Use clear, realistic **English placeholder specs** clearly flagged as `sample` / `placeholder` until verified manufacturer data is delivered.
- Design for **static export on GitHub Pages** (`https://narges82.github.io/industrial-machinery-showcase/`) with zero billing: pre-optimized static imagery, configurable `basePath`, and a free-tier static form endpoint (or `mailto:` fallback) for RFQ inquiries.
