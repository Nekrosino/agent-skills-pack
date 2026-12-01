#!/usr/bin/env node
// Installs a curated set of agent skills. Usage: node bin/install.mjs [--dry-run] [--skip-plugins]
import { spawnSync } from "node:child_process";

const dry = process.argv.includes("--dry-run");
const skipPlugins = process.argv.includes("--skip-plugins");
const isWin = process.platform === "win32";

// Skills installed through the `skills` CLI (https://www.npmjs.com/package/skills), globally.
const SKILLS = [
  { name: "find-skills",   args: ["vercel-labs/skills", "--skill", "find-skills"] },
  { name: "ponytail",      args: ["DietrichGebert/ponytail", "--skill", "ponytail"] },
  { name: "context7-mcp",  args: ["upstash/context7", "--skill", "context7-mcp"] },
  { name: "emil-design-eng + animation skills (Emil Kowalski)", args: ["emilkowalski/skills", "--skill", "*"] },
];

// Claude Code plugins (skip with --skip-plugins or if `claude` CLI is missing).
const PLUGINS = [
  { name: "caveman",        repo: "JuliusBrussee/caveman",                 id: "caveman@caveman" },
  { name: "ui-ux-pro-max",  repo: "nextlevelbuilder/ui-ux-pro-max-skill",  id: "ui-ux-pro-max@ui-ux-pro-max-skill" },
];

function run(cmd, args) {
  console.log(`$ ${cmd} ${args.join(" ")}`);
  if (dry) return true;
  const r = spawnSync(cmd, args, { stdio: "inherit", shell: isWin });
  return r.status === 0;
}

const failed = [];
for (const s of SKILLS) {
  console.log(`\n== skill: ${s.name}`);
  if (!run("npx", ["-y", "skills", "add", ...s.args, "-g", "-y"])) failed.push(s.name);
}

if (!skipPlugins) {
  const hasClaude = dry || spawnSync("claude", ["--version"], { shell: isWin }).status === 0;
  if (!hasClaude) {
    console.log("\n`claude` CLI not found: skipping plugins (caveman, ui-ux-pro-max). Install Claude Code, then rerun.");
    failed.push("plugins (claude CLI missing)");
  } else {
    for (const p of PLUGINS) {
      console.log(`\n== plugin: ${p.name}`);
      const ok = run("claude", ["plugin", "marketplace", "add", p.repo]) &&
                 run("claude", ["plugin", "install", p.id]);
      if (!ok) failed.push(p.name);
    }
  }
}

console.log(failed.length ? `\nDone with failures: ${failed.join(", ")}` : "\nAll installed. Restart your agent session to load them.");
process.exit(failed.length ? 1 : 0);
