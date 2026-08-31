#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const MAX_LINES = 300;
const WARN_LINES = 250;

// Get the file that was just edited from environment or args
const filePath = process.env.CLAUDE_FILE_PATH || process.argv[2];

if (!filePath) {
  process.exit(0);
}

// Only check JS/TS/CSS files in src/
const ext = path.extname(filePath);
if (![".js", ".ts", ".tsx", ".jsx", ".css"].includes(ext)) {
  process.exit(0);
}

// Skip node_modules, .next, etc.
if (filePath.includes("node_modules") || filePath.includes(".next") || filePath.includes("dist")) {
  process.exit(0);
}

try {
  const content = fs.readFileSync(filePath, "utf-8");
  const lineCount = content.split("\n").length;
  const relativePath = path.relative(process.cwd(), filePath);

  if (lineCount > MAX_LINES) {
    console.error(`\n❌ BLOCKED: ${relativePath} has ${lineCount} lines (max: ${MAX_LINES})`);
    console.error(`   → Split this file before continuing.\n`);
    process.exit(1); // Non-zero = block
  }

  if (lineCount > WARN_LINES) {
    console.warn(`\n⚠️  WARNING: ${relativePath} has ${lineCount} lines (target: 150-200, max: 300)`);
    console.warn(`   → Consider splitting soon.\n`);
  }
} catch (e) {
  // File might not exist yet, that's fine
  process.exit(0);
}
