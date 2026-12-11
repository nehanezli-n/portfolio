import fs from "node:fs";
import path from "node:path";

const NEXT_SERVER_APP_DIR = path.join(process.cwd(), ".next", "server", "app");

function walkHtmlFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkHtmlFiles(full));
    } else if (entry.name.endsWith(".html")) {
      files.push(full);
    }
  }
  return files;
}

const htmlFiles = walkHtmlFiles(NEXT_SERVER_APP_DIR);
const offending = [];

for (const file of htmlFiles) {
  const content = fs.readFileSync(file, "utf8");
  if (content.includes("{{")) {
    offending.push(path.relative(process.cwd(), file));
  }
}

if (offending.length > 0) {
  console.error(
    `[postbuild-check] Found unresolved "{{" placeholder token(s) in:\n` +
      offending.map((f) => ` - ${f}`).join("\n")
  );
  process.exit(1);
}

console.log(
  `[postbuild-check] Verified ${htmlFiles.length} rendered HTML file(s) with zero "{{" tokens.`
);
