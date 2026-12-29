// Fails the build when a screen leaves the Primer-only rule.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// theme.css may set Primer Brand's variables, plus the few properties that keep the header on screen the overscroll pink and the drawings at full size.
const sticky = ["position", "top", "z-index", "padding-block", "background", "border-bottom", "scroll-padding-top", "overscroll-behavior", "flex-shrink"];
const theme = join("app", "theme.css");
const problems = [];
for (const root of ["app", "components"]) {
  for (const name of readdirSync(root, { recursive: true })) {
    const path = join(root, name);
    if (path === theme) {
      const declarations = readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").match(/[\w-]+(?=\s*:\s*[^{};]+;)/g) ?? [];
      if (declarations.some((name) => !name.startsWith("--brand-") && !sticky.includes(name)))
        problems.push(`${path}: only --brand- variables and the sticky header`);
    } else if (/\.(css|scss|sass|less)$/.test(path)) problems.push(`${path}: custom stylesheet`);
    if (!/\.tsx?$/.test(path)) continue;
    const source = readFileSync(path, "utf8");
    if (/\b(className|style|sx)=|<style\b/.test(source)) problems.push(`${path}: className, style or sx`);
  }
}
// Visible text belongs in content/site.json.
for (const name of readdirSync("components", { recursive: true })) {
  if (!/\.tsx?$/.test(name)) continue;
  if (/[\u0370-\u03ff\u1f00-\u1fff]/.test(readFileSync(join("components", name), "utf8")))
    problems.push(`components/${name}: Greek text, move it to content/site.json`);
}

if (problems.length) {
  console.error(`UI rules broken:\n${problems.join("\n")}`);
  process.exit(1);
}
