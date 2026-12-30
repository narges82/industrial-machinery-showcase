#!/usr/bin/env node
/**
 * Installs local Git hooks for Conventional Commits and repository hygiene checks.
 * Usage: node scripts/setup-git-hooks.mjs
 */

import fs from "node:fs";
import path from "node:path";

const hooksDir = path.join(process.cwd(), ".git", "hooks");

if (!fs.existsSync(path.join(process.cwd(), ".git"))) {
  console.error("Error: No .git directory found. Run 'git init' first.");
  process.exit(1);
}

fs.mkdirSync(hooksDir, { recursive: true });

const preCommit = `#!/usr/bin/env sh
set -eu
node scripts/validate-repo.mjs
`;

const commitMsg = `#!/usr/bin/env sh
set -eu
MSG_FILE="$1"
FIRST_LINE="$(head -n 1 "$MSG_FILE")"
PATTERN='^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|sec|revert)(\\([a-z0-9._-]+\\))?(!)?: .{1,72}$'
# Allow Git-generated merge and revert messages
if printf '%s' "$FIRST_LINE" | grep -Eq '^(Merge |Revert ")'; then
  exit 0
fi
if ! printf '%s' "$FIRST_LINE" | grep -Eq "$PATTERN"; then
  echo "ERROR: Commit message must follow Conventional Commits:"
  echo "  <type>(<scope>): <imperative english summary>"
  echo "  Allowed types: feat, fix, docs, style, refactor, perf, test, build, ci, chore, sec, revert"
  echo "  Received: $FIRST_LINE"
  exit 1
fi
`;

for (const [name, body] of [
  ["pre-commit", preCommit],
  ["commit-msg", commitMsg],
]) {
  const target = path.join(hooksDir, name);
  fs.writeFileSync(target, body, { encoding: "utf8", mode: 0o755 });
  console.log(`Installed .git/hooks/${name}`);
}

console.log("Local Git hooks configured.");
