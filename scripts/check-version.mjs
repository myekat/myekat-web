// Fails a pull request whose package.json version is not higher than the one on its base branch.
// Usage: node scripts/check-version.mjs <base package.json>
import { readFileSync } from "node:fs";

const read = (path) => JSON.parse(readFileSync(path, "utf8")).version ?? "0.0.0";
const base = read(process.argv[2]);
const head = read("package.json");

if (head.localeCompare(base, undefined, { numeric: true }) <= 0) {
  console.error(`Version ${head} is not higher than ${base}. Run: npm version patch --no-git-tag-version`);
  process.exit(1);
}
console.log(`Version ${base} -> ${head}`);
