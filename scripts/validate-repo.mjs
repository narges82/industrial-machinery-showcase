#!/usr/bin/env node
/**
 * Repository hygiene validator (zero external dependencies):
 * 1. Enforces English-only policy (no Persian/Arabic script characters outside allowlist).
 * 2. Validates YAML frontmatter (name, description) in every .agents/skills/<name>/SKILL.md.
 * 3. Validates JSON syntax for all JSON files under .agents/.
 * 4. Checks for common hardcoded secret patterns.
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

const IGNORED_DIRS = new Set([
  ".git",
  "node_modules",
  ".next",
  "dist",
  "build",
  "out",
  "coverage",
  "playwright-report",
  "test-results",
]);

// Local user reference file kept outside committed git history
const NON_ENGLISH_ALLOWLIST = new Set(["helper.md"]);

const TEXT_EXTENSIONS = new Set([
  ".md",
  ".txt",
  ".json",
  ".yml",
  ".yaml",
  ".mjs",
  ".js",
  ".jsx",
  ".ts",
  ".tsx",
  ".css",
  ".scss",
  ".html",
  ".svg",
  ".sh",
  ".py",
  ".ps1",
  ".env.example",
]);

const PERSIAN_ARABIC_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

const SECRET_PATTERNS = [
  { label: "AWS access key", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { label: "GitHub token", re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{36,}\b/ },
  { label: "GitHub fine-grained PAT", re: /\bgithub_pat_[A-Za-z0-9_]{60,}\b/ },
  { label: "OpenAI/Stripe-like secret key", re: /\bsk-(?:live|test|proj)-[A-Za-z0-9_-]{20,}\b/ },
  { label: "Google API key", re: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { label: "npm access token", re: /\bnpm_[A-Za-z0-9]{36}\b/ },
  { label: "Private key block", re: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { label: "Slack token", re: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/ },
  { label: "Slack webhook URL", re: /https:\/\/hooks\.slack\.com\/services\/T[A-Z0-9]+\/B[A-Z0-9]+\/[A-Za-z0-9]+/ },
];

const errors = [];
const warnings = [];

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results;
}

function isTextFile(filePath) {
  const base = path.basename(filePath);
  if (base === ".gitignore" || base === ".gitattributes" || base === ".editorconfig") return true;
  if (base.endsWith(".env.example")) return true;
  return TEXT_EXTENSIONS.has(path.extname(filePath).toLowerCase());
}

function validateSkillFrontmatter(filePath, content, rel) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    errors.push(`Missing YAML frontmatter in ${rel}`);
    return;
  }
  const block = match[1];
  const lines = block.split(/\r?\n/).filter((line) => !line.trim().startsWith("#"));
  const hasName = lines.some((line) => /^name:\s*.+/.test(line.trim()));
  const hasDesc = lines.some((line) => /^description:\s*.*/.test(line.trim()));
  if (!hasName) errors.push(`Missing frontmatter 'name' in ${rel}`);
  if (!hasDesc) errors.push(`Missing frontmatter 'description' in ${rel}`);

  const nameMatch = lines.map((l) => l.trim()).find((l) => /^name:\s*/.test(l));
  if (nameMatch) {
    const rawName = nameMatch.replace(/^name:\s*/, "").replace(/^['"]|['"]$/g, "").trim();
    if (!/^[a-z0-9-]+$/.test(rawName)) {
      warnings.push(`Skill name '${rawName}' in ${rel} should be lowercase kebab-case`);
    }
  }
}

const files = walk(ROOT);
let skillCount = 0;
let jsonCount = 0;
const seenSkillNames = new Map();

for (const filePath of files) {
  const rel = path.relative(ROOT, filePath).replace(/\\/g, "/");
  if (!isTextFile(filePath)) continue;

  const raw = fs.readFileSync(filePath);
  // Check UTF-8 BOM on JSON files
  if (rel.endsWith(".json") && raw.length >= 3 && raw[0] === 0xef && raw[1] === 0xbb && raw[2] === 0xbf) {
    errors.push(`Unexpected UTF-8 BOM in JSON file: ${rel}`);
  }

  const content = raw.toString("utf8");

  // 1. English-only check (skip allowlisted local reference file)
  if (!NON_ENGLISH_ALLOWLIST.has(rel)) {
    if (PERSIAN_ARABIC_RE.test(content)) {
      errors.push(`Non-English (Persian/Arabic script) characters detected in ${rel}`);
    }
  }

  // 2. Secret scan (skip validator itself)
  if (rel !== "scripts/validate-repo.mjs" && !NON_ENGLISH_ALLOWLIST.has(rel)) {
    for (const { label, re } of SECRET_PATTERNS) {
      if (re.test(content)) {
        errors.push(`Potential secret (${label}) detected in ${rel}`);
      }
    }
  }

  // 3. Skill frontmatter validation
  if (/^\.agents\/skills\/[^/]+\/SKILL\.md$/.test(rel)) {
    skillCount += 1;
    validateSkillFrontmatter(filePath, content, rel);
    const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (fm) {
      const nameLine = fm[1]
        .split(/\r?\n/)
        .map((l) => l.trim())
        .find((l) => /^name:\s*/.test(l));
      if (nameLine) {
        const sName = nameLine.replace(/^name:\s*/, "").replace(/^['"]|['"]$/g, "").trim();
        if (seenSkillNames.has(sName)) {
          errors.push(`Duplicate skill name '${sName}' in ${rel} and ${seenSkillNames.get(sName)}`);
        } else {
          seenSkillNames.set(sName, rel);
        }
      }
    }
  }

  // 4. JSON syntax validation under .agents/
  if (rel.startsWith(".agents/") && rel.endsWith(".json")) {
    jsonCount += 1;
    try {
      JSON.parse(content.replace(/^\uFEFF/, ""));
    } catch (err) {
      errors.push(`Invalid JSON in ${rel}: ${err.message}`);
    }
  }
}

console.log(`Checked ${files.length} files (${skillCount} skills, ${jsonCount} .agents JSON files).`);

if (warnings.length > 0) {
  console.warn("\nWarnings:");
  for (const w of warnings) console.warn(`  - ${w}`);
}

if (errors.length > 0) {
  console.error("\nValidation FAILED:");
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log("Validation PASSED.");
