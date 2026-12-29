// Fails the build when a screen leaves the Primer-only rule.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const problems = [];
for (const root of ["app", "components"]) {
  for (const name of readdirSync(root, { recursive: true })) {
    const path = join(root, name);
    if (/\.(css|scss|sass|less)$/.test(path)) problems.push(`${path}: custom stylesheet`);
    if (!/\.tsx?$/.test(path)) continue;
    const source = readFileSync(path, "utf8");
    if (/\b(className|style|sx)=|<style\b/.test(source)) problems.push(`${path}: className, style or sx`);
  }
}
// Visible text belongs in content/site.json.
for (const name of readdirSync("components")) {
  if (/[\u0370-\u03ff\u1f00-\u1fff]/.test(readFileSync(join("components", name), "utf8")))
    problems.push(`components/${name}: Greek text, move it to content/site.json`);
}

if (problems.length) {
  console.error(`UI rules broken:\n${problems.join("\n")}`);
  process.exit(1);
}
