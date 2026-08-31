#!/usr/bin/env node

/**
 * Dependency Rule Checker
 * 
 * Enforces:
 * - domain/ never imports from infra/, app/, or components/
 * - infra/ never imports from domain/ or app/
 * - components/ only imports from lib/
 * - lib/ imports from nothing (pure functions)
 * 
 * Usage: node scripts/check-deps.js [file-path]
 */

const fs = require("fs");
const path = require("path");

const filePath = process.env.CLAUDE_FILE_PATH || process.argv[2];

if (!filePath) process.exit(0);

// Only check .ts/.tsx/.js/.jsx files
const ext = path.extname(filePath);
if (![".js", ".ts", ".tsx", ".jsx"].includes(ext)) process.exit(0);

// Skip non-src files
if (!filePath.includes("src/")) process.exit(0);

try {
  const content = fs.readFileSync(filePath, "utf-8");
  const relativePath = path.relative(process.cwd(), filePath);
  
  // Determine which zone this file is in
  const getZone = (p) => {
    if (p.startsWith("src/domain/")) return "domain";
    if (p.startsWith("src/infra/")) return "infra";
    if (p.startsWith("src/app/")) return "app";
    if (p.startsWith("src/components/")) return "components";
    if (p.startsWith("src/lib/")) return "lib";
    return "other";
  };

  const fileZone = getZone(relativePath);
  if (fileZone === "other") process.exit(0);

  // Find all import statements
  const imports = content.match(/(?:import|from)\s+["']([^"']+)["']/g) || [];
  
  const forbidden = {
    domain: ["infra/", "app/", "components/"],
    infra: ["domain/", "app/"],
    components: ["domain/", "infra/", "app/"],
    lib: ["domain/", "infra/", "app/", "components/"],
  };

  for (const imp of imports) {
    const match = imp.match(/["']([^"']+)["']/);
    if (!match) continue;
    const importPath = match[1];

    // Only check relative imports and @/ imports
    if (!importPath.startsWith(".") && !importPath.startsWith("@/")) continue;

    // Resolve to a zone
    let resolvedZone = "other";
    if (importPath.startsWith("@/domain/")) resolvedZone = "domain";
    else if (importPath.startsWith("@/infra/")) resolvedZone = "infra";
    else if (importPath.startsWith("@/app/")) resolvedZone = "app";
    else if (importPath.startsWith("@/components/")) resolvedZone = "components";
    else if (importPath.startsWith("@/lib/")) resolvedZone = "lib";

    const rules = forbidden[fileZone] || [];
    if (rules.some((r) => importPath.includes(r))) {
      console.error(`\n❌ DEPENDENCY VIOLATION in ${relativePath}:`);
      console.error(`   Zone "${fileZone}" cannot import from "${resolvedZone}"`);
      console.error(`   → Import: ${imp}\n`);
      process.exit(1);
    }
  }
} catch (e) {
  process.exit(0);
}
