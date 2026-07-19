import { readFileSync, writeFileSync, readdirSync } from "fs";
import { join } from "path";

function walk(dir) {
  const files = [];
  try {
    const entries = readdirSync(dir, { withFileTypes: true });
    entries.forEach((e) => {
      const p = join(dir, e.name);
      if (e.isDirectory()) {
        if (["node_modules", ".git", ".pack", "dist", "coverage", ".nuxt", ".scripts"].includes(e.name)) return;
        files.push(...walk(p));
      } else if (/\.(ts|js|mjs|json|md|vue|yaml|yml)$/i.test(e.name)) {
        files.push(p);
      }
    });
  } catch {}
  return files;
}

const files = walk(".");
let changed = 0;
files.forEach((f) => {
  let c = readFileSync(f, "utf8");
  const orig = c;
  c = c.split("@contentpilot/").join("@seopilot/");
  c = c.split("ContentPilot").join("SeoPilot");
  c = c.split("contentpilot").join("seopilot");
  if (c !== orig) {
    writeFileSync(f, c, "utf8");
    changed++;
    console.log(f);
  }
});
console.log("Changed: " + changed + " files");
