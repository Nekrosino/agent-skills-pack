# agent-skills-pack

One-command install of a curated agent skill set:

- **caveman**: terse output mode, fewer tokens
- **ponytail**: smallest-change coding mode
- **context7**: current library docs via the `find-docs` skill and `ctx7` CLI, no MCP
- **find-skills**: discover and install more skills
- **ui-ux-pro-max**: UI/UX design intelligence
- **Emil Kowalski design skills**: `emil-design-eng`, animation, gestures, and more

## Install

Requires Node 18+. Claude Code CLI needed for the two plugins.

```bash
git clone https://github.com/Nekrosino/agent-skills-pack.git
cd agent-skills-pack
node bin/install.mjs            # add --dry-run to preview, --skip-plugins to skip plugins
```

Or with npm from a clone: `npm run install-skills`.

## For agents

Read [AGENTS.md](AGENTS.md).

## License

MIT for this installer. Each skill keeps its own upstream license.
