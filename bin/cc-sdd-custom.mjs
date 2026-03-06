#!/usr/bin/env node

import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const templatesDir = resolve(__dirname, "..", "templates");
const targetDir = process.cwd();

// --- Step 1: Run original cc-sdd with all passed arguments ---
const args = process.argv.slice(2);
const ccSddArgs = args.filter((a) => a !== "--skip-cc-sdd");
const skipCcSdd = args.includes("--skip-cc-sdd");

if (!skipCcSdd) {
  console.log("\n=== Running cc-sdd@latest ===\n");
  try {
    execSync(`npx cc-sdd@latest ${ccSddArgs.join(" ")}`, {
      cwd: targetDir,
      stdio: "inherit",
    });
  } catch {
    console.error("cc-sdd failed. Continuing with custom files...");
  }
}

// --- Step 2: Copy custom template files ---
console.log("\n=== Adding custom files ===\n");

function copyTemplates(srcDir, destDir) {
  if (!existsSync(srcDir)) return 0;

  let count = 0;
  const entries = readdirSync(srcDir);

  for (const entry of entries) {
    const srcPath = join(srcDir, entry);
    const destPath = join(destDir, entry);

    if (statSync(srcPath).isDirectory()) {
      mkdirSync(destPath, { recursive: true });
      count += copyTemplates(srcPath, destPath);
    } else {
      if (existsSync(destPath)) {
        console.log(`  SKIP (exists): ${destPath.replace(targetDir + "/", "")}`);
      } else {
        mkdirSync(dirname(destPath), { recursive: true });
        cpSync(srcPath, destPath);
        console.log(`  ADD: ${destPath.replace(targetDir + "/", "")}`);
        count++;
      }
    }
  }
  return count;
}

const copied = copyTemplates(templatesDir, targetDir);
console.log(`\nDone! Added ${copied} custom file(s).\n`);
