# Instructions for AI agents

Goal: install the skill pack on the user's machine. Do exactly this.

1. Check prerequisites: `node -v` (>= 18) and `git --version`. Optional: `claude --version` (needed only for the caveman and ui-ux-pro-max plugins).
2. Clone and run the installer:
   ```
   git clone https://github.com/Nekrosino/agent-skills-pack.git
   cd agent-skills-pack
   node bin/install.mjs
   ```
   Use `--dry-run` first if the user wants to preview. Use `--skip-plugins` if the `claude` CLI is unavailable.
3. Report which items succeeded and which failed. Do not claim success if the script exited non-zero.
4. Tell the user to restart the agent session so new skills load.

## What gets installed

| Item | Source | Method |
|------|--------|--------|
| find-skills | vercel-labs/skills | `npx skills add` (global) |
| ponytail | DietrichGebert/ponytail | `npx skills add` (global) |
| context7-mcp (skill) | upstash/context7 | `npx skills add` (global) |
| Emil Kowalski design skills (emil-design-eng, animate, gestures, ...) | emilkowalski/skills | `npx skills add` (global) |
| caveman | JuliusBrussee/caveman | Claude Code plugin |
| ui-ux-pro-max | nextlevelbuilder/ui-ux-pro-max-skill | Claude Code plugin |

## Notes
- The context7 skill only guides usage. Fetching docs needs the Context7 MCP server connected and authenticated (`/mcp` in Claude Code).
- Installer is idempotent; rerun to update. Third-party skills are fetched from their own repos, not vendored here. Review them before trusting.
